import FallbackImage from "./FallbackImage";

interface MapBlockProps {
  label?: string;
  className?: string;
}

function buildTiles() {
  const tiles: { src: string; key: string }[] = [];
  for (let y = 6026; y <= 6030; y++) {
    for (let x = 11584; x <= 11590; x++) {
      const sub = "abc"[(x + y) % 3];
      tiles.push({ key: `${x}-${y}`, src: `https://${sub}.basemaps.cartocdn.com/dark_all/14/${x}/${y}.png` });
    }
  }
  return tiles;
}

const TILES = buildTiles();

export default function MapBlock({ label = "бул. Эркиндик, 35, 3 этаж", className = "" }: MapBlockProps) {
  return (
    <div className={`relative h-full w-full min-h-[360px] overflow-hidden rounded-lg bg-panel ${className}`}>
      <div
        className="absolute grid"
        style={{
          left: "calc(50% - 852px)",
          top: "calc(50% - 530px)",
          width: 1792,
          height: 1280,
          gridTemplateColumns: "repeat(7,256px)",
          gridAutoRows: "256px",
          filter: "sepia(.35) saturate(.9) brightness(1.05) contrast(1.05)",
        }}
      >
        {TILES.map((t) => (
          <FallbackImage key={t.key} src={t.src} alt="" className="block h-[256px] w-[256px]" />
        ))}
      </div>

      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(0,10,13,0) 30%, rgba(0,10,13,.75) 100%)",
        }}
      />

      <div
        className="pointer-events-none absolute left-1/2 top-1/2 flex flex-col items-center"
        style={{ transform: "translate(-50%,-100%)" }}
      >
        <div className="relative flex h-[52px] w-[52px] items-center justify-center">
          <span className="animate-map-pulse absolute -inset-1.5 rounded border border-gold" style={{ transform: "rotate(45deg)" }} />
          <span
            className="absolute inset-0 rounded bg-gold shadow-[0_12px_30px_rgba(0,0,0,.5)]"
            style={{ transform: "rotate(45deg)" }}
          />
          <span className="relative font-display text-[17px] font-medium tracking-[.04em] text-ink">AT</span>
        </div>
        <span className="h-[22px] w-px bg-gold" />
      </div>

      <div
        className="absolute flex flex-col gap-1 rounded-md border border-gold/35 bg-ink/90 px-4 py-3 font-sans"
        style={{ left: "calc(50% + 44px)", top: "calc(50% - 74px)" }}
      >
        <span className="font-display text-[17px] tracking-[.06em] text-gold">ALA-TOO REALTY</span>
        <span className="whitespace-nowrap text-xs text-cream">{label}</span>
      </div>
    </div>
  );
}
