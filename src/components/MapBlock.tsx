"use client";

import { useEffect, useRef, useState } from "react";
import type { Map as MapLibreMap, StyleSpecification } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { ADDRESS_STREET, OFFICE_LNGLAT, OFFICE_ROUTE } from "@/lib/data";

interface MapBlockProps {
  label?: string;
  className?: string;
}

// Векторные тайлы OpenFreeMap (данные OpenStreetMap): без ключа и без лимитов.
const STYLE_URL = "https://tiles.openfreemap.org/styles/dark";
const ZOOM = 15.6;

// Цвета сайта (globals.css → @theme).
const C = {
  ink: "#000A0D",
  panel: "#0C1B20",
  panel2: "#10232A",
  panel3: "#122A31",
  gold: "#BF9E77",
  cream: "#F0EAE3",
  muted: "#8A9294",
};

const NAME = ["coalesce", ["get", "name:ru"], ["get", "name"]];

type Paint = Record<string, unknown>;
type Layer = { id: string; type: string; "source-layer"?: string; layout?: Paint; paint?: Paint };

/** Перекрашивает тёмный стиль OpenFreeMap в палитру сайта и переводит подписи на русский. */
function theme(style: StyleSpecification): StyleSpecification {
  const paint: Record<string, Paint> = {
    background: { "background-color": C.ink },
    water: { "fill-color": "#08161B" },
    waterway: { "line-color": "#0B1E24" },
    landuse_residential: { "fill-color": C.ink, "fill-opacity": 1 },
    landcover_wood: { "fill-color": "#0A1A17", "fill-opacity": 0.7 },
    landuse_park: { "fill-color": "#0A1A17" },
    building: { "fill-color": C.panel, "fill-outline-color": C.panel3 },
    highway_path: { "line-color": C.panel3 },
    highway_minor: { "line-color": C.panel2, "line-opacity": 1 },
    highway_major_casing: { "line-color": C.ink },
    highway_major_inner: { "line-color": "#24302F" },
    highway_major_subtle: { "line-color": "#24302F" },
    highway_motorway_casing: { "line-color": C.ink },
    highway_motorway_inner: { "line-color": "#3A3329" },
    highway_motorway_subtle: { "line-color": "#3A3329" },
    railway: { "line-color": C.panel3 },
    railway_dashline: { "line-color": C.ink },
    railway_transit: { "line-color": C.panel3 },
    railway_minor: { "line-color": C.panel3 },
  };

  // Слои правим как JSON: типы MapLibre не дают свести разные виды слоёв в одном map.
  const layers = (style.layers as unknown as Layer[])
    .filter((layer) => layer.id !== "ne2_shaded" && !layer.id.startsWith("road_oneway"))
    .map((layer): Layer => {
      if (layer.type !== "symbol") return { ...layer, paint: { ...layer.paint, ...paint[layer.id] } };
      return {
        ...layer,
        layout: { ...layer.layout, "text-field": NAME },
        paint: {
          ...layer.paint,
          "text-color": layer["source-layer"] === "place" ? C.gold : C.muted,
          "text-halo-color": C.ink,
          "text-halo-width": 1.2,
          "text-halo-blur": 0,
        },
      };
    }) as unknown as StyleSpecification["layers"];

  return { ...style, layers };
}

function markerElement() {
  const el = document.createElement("div");
  el.className = "pointer-events-none flex flex-col items-center";
  el.innerHTML = `
    <div class="relative flex h-[52px] w-[52px] items-center justify-center">
      <span class="animate-map-pulse absolute -inset-1.5 rounded border border-gold" style="transform:rotate(45deg)"></span>
      <span class="absolute inset-0 rounded bg-gold shadow-[0_12px_30px_rgba(0,0,0,.5)]" style="transform:rotate(45deg)"></span>
      <span class="relative font-display text-[17px] font-medium tracking-[.04em] text-ink">AT</span>
    </div>
    <span class="h-[22px] w-px bg-gold"></span>`;
  return el;
}

export default function MapBlock({ label = ADDRESS_STREET, className = "" }: MapBlockProps) {
  const box = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const node = box.current;
    if (!node) return;
    let map: MapLibreMap | undefined;
    let cancelled = false;

    // Библиотека и тайлы грузятся, только когда карта подъезжает к экрану.
    const io = new IntersectionObserver(
      async ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        try {
          const [{ default: maplibregl }, style] = await Promise.all([
            import("maplibre-gl"),
            fetch(STYLE_URL).then((r) => {
              if (!r.ok) throw new Error(`style ${r.status}`);
              return r.json() as Promise<StyleSpecification>;
            }),
          ]);
          if (cancelled) return;
          map = new maplibregl.Map({
            container: node,
            style: theme(style),
            center: OFFICE_LNGLAT,
            zoom: ZOOM,
            minZoom: 11,
            maxZoom: 18,
            pitchWithRotate: false,
            dragRotate: false,
            scrollZoom: false,
            cooperativeGestures: true,
            attributionControl: { compact: true },
          });
          map.touchZoomRotate.disableRotation();
          map.addControl(new maplibregl.NavigationControl({ showCompass: false }), "bottom-right");
          new maplibregl.Marker({ element: markerElement(), anchor: "bottom" }).setLngLat(OFFICE_LNGLAT).addTo(map);
          map.once("load", () => !cancelled && setReady(true));
        } catch {
          // Нет сети или WebGL — остаётся заглушка с меткой.
        }
      },
      { rootMargin: "300px" },
    );
    io.observe(node);

    return () => {
      cancelled = true;
      io.disconnect();
      map?.remove();
    };
  }, []);

  return (
    <div className={`map-block relative h-full w-full min-h-[360px] overflow-hidden rounded-lg bg-panel ${className}`}>
      <div ref={box} className={`absolute inset-0 transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`} />

      {!ready && (
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 flex flex-col items-center"
          style={{ transform: "translate(-50%,-100%)" }}
        >
          <div className="relative flex h-[52px] w-[52px] items-center justify-center">
            <span className="absolute inset-0 rounded bg-gold" style={{ transform: "rotate(45deg)" }} />
            <span className="relative font-display text-[17px] font-medium tracking-[.04em] text-ink">AT</span>
          </div>
          <span className="h-[22px] w-px bg-gold" />
        </div>
      )}

      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(ellipse at center, rgba(0,10,13,0) 45%, rgba(0,10,13,.7) 100%)" }}
      />

      <div className="absolute top-4 left-4 flex flex-col gap-1 rounded-md border border-gold/35 bg-ink/90 px-4 py-3 font-sans backdrop-blur-sm">
        <span className="font-display text-[17px] tracking-[.06em] text-gold">ALA-TOO REALTY</span>
        <span className="text-xs text-cream">{label}</span>
        <a
          href={OFFICE_ROUTE}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-1.5 text-[11px] tracking-[.14em] text-gold uppercase underline-offset-4 hover:underline"
        >
          Маршрут в 2ГИС →
        </a>
      </div>
    </div>
  );
}
