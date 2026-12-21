export interface SiteObject {
  /** Латиница: ключ и имя файла картинки. */
  slug: string;
  /** Как на карточке. */
  name: string;
  /** /images/objects/<slug>.webp */
  cover?: string;
}

/**
 * Наши объекты — 6 ЖК в порядке клиента. Их показывает список внизу hero, окно заявки, форма на главной и футер.
 * Цен, площадей и сроков здесь нет и не будет (AGENTS.md, раздел 3).
 */
export const OBJECTS: SiteObject[] = [
  { slug: "dubai", name: "Дубай", cover: "/images/objects/dubai.webp" },
  { slug: "tyan-shan", name: "Тянь-Шань", cover: "/images/objects/tyan-shan.webp" },
  { slug: "frantsuzskiy-megapolis", name: "Французский мегаполис", cover: "/images/objects/frantsuzskiy-megapolis.webp" },
  { slug: "evernew", name: "Эверню", cover: "/images/objects/evernew.webp" },
  { slug: "vi-tower", name: "VI Tower", cover: "/images/objects/vi-tower.webp" },
  { slug: "capital-towers", name: "Capital Towers", cover: "/images/objects/capital-towers.webp" },
];

export function objectName(slug: string) {
  return OBJECTS.find((o) => o.slug === slug)?.name;
}
