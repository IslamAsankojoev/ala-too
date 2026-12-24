import { SHOW } from "./visibility";

export interface CatalogObject {
  id: number;
  type: string;
  title: string;
  district: string;
  area: number;
  beds: number;
  floor?: string;
  land?: string;
  rent?: boolean;
  img: string;
  ph: string;
  badge?: string;
}

const TEAM = "/images/team/team.webp";

export const CATALOG: CatalogObject[] = [
  {
    id: 1,
    type: "Квартира",
    title: "Стильная видовая квартира в клубном доме",
    district: "Золотой квадрат",
    area: 82,
    beds: 1,
    floor: "16/18 этаж",
    img: "/images/catalog/1.jpg",
    ph: "Интерьер · LOT_1",
    badge: "Новое",
  },
  {
    id: 2,
    type: "Квартира",
    title: "Просторная квартира с видом на горы",
    district: "Восток-5",
    area: 172,
    beds: 3,
    floor: "16/20 этаж",
    img: "/images/catalog/2.jpg",
    ph: "Гостиная · LOT_2",
  },
  {
    id: 3,
    type: "Пентхаус",
    title: "Пентхаус без отделки с панорамными окнами",
    district: "Джал",
    area: 187,
    beds: 4,
    floor: "21/21 этаж",
    img: "/images/catalog/3.jpg",
    ph: "Интерьер · LOT_3",
    badge: "Старт продаж",
  },
  {
    id: 4,
    type: "Квартира",
    title: "Светлая квартира с готовым ремонтом",
    district: "Асанбай",
    area: 69,
    beds: 2,
    floor: "9/12 этаж",
    img: "/images/catalog/4.jpg",
    ph: "Гостиная · LOT_4",
  },
  {
    id: 5,
    type: "Квартира",
    title: "Угловая квартира с кухней-гостиной и камином",
    district: "Филармония",
    area: 137,
    beds: 3,
    floor: "7/10 этаж",
    img: "/images/catalog/5.jpg",
    ph: "Кухня-гостиная · LOT_5",
  },
  {
    id: 6,
    type: "Дом",
    title: "Коттедж в европейском стиле у предгорий",
    district: "Кой-Таш, 15 км от Бишкека",
    area: 214,
    beds: 4,
    land: "участок 10 соток",
    img: "/images/catalog/6.jpg",
    ph: "Интерьер дома · HOUSE_1",
  },
  {
    id: 7,
    type: "Дом",
    title: "Современный коттедж с каминным залом и спа-зоной",
    district: "Чон-Арык",
    area: 403,
    beds: 4,
    land: "участок 24 сотки",
    img: "/images/catalog/7.jpg",
    ph: "Каминный зал · HOUSE_2",
  },
  {
    id: 8,
    type: "Аренда",
    title: "Апартаменты с панорамными окнами",
    district: "Южная магистраль",
    area: 84,
    beds: 1,
    floor: "20 этаж",
    rent: true,
    img: "/images/catalog/8.jpg",
    ph: "Гостиная · LOT_6",
  },
];

export function getObjectById(id: number) {
  return CATALOG.find((o) => o.id === id);
}

export function similarTo(id: number, count = 3) {
  const others = CATALOG.filter((o) => o.id !== id);
  return others.slice(0, count);
}

interface CategoryTile {
  t: string;
  n: string;
  img: string;
  flip?: boolean;
}

interface CategoryGroup {
  h: string;
  items: CategoryTile[];
}

function tile(t: string, n: string, f: string, flip = false): CategoryTile {
  return { t, n, img: `/images/categories/${f}.png`, flip };
}

export const CATEGORIES: CategoryGroup[] = [
  {
    h: "Городская",
    items: [
      tile("Квартиры в новостройках", "186 объектов", "from-developers"),
      tile("Вторичное жильё", "142 объекта", "from-owners"),
      tile("Аренда квартир", "64 объекта", "flat-rent"),
    ],
  },
  {
    h: "Загородная",
    items: [
      tile("Дома", "48 объектов", "country-houses"),
      tile("Таунхаусы", "17 объектов", "townhouses"),
      tile("Участки", "31 объект", "land-plots"),
    ],
  },
  {
    h: "Коммерческая",
    items: [
      tile("Офисы", "22 объекта", "offices"),
      tile("Помещения", "19 объектов", "offices", true),
      tile("Аренда коммерции", "27 объектов", "from-developers", true),
    ],
  },
];

export const HOME_OWNERS = [
  {
    e: "Продажа",
    t: "Продать недвижимость",
    d: "Оценим, подготовим документы и найдём покупателя. В среднем — за 45 дней.",
    b: "Оставить заявку",
    img: "/images/video/handshake.jpg",
  },
  {
    e: "Аренда",
    t: "Сдать недвижимость",
    d: "Проверим арендатора, составим договор и возьмём на себя показы.",
    b: "Оставить заявку",
    img: "/images/video/consult-sofa.jpg",
  },
];

export interface BentoItem {
  area: "a" | "b" | "c" | "d" | "e" | "f";
  type: string;
  badge: string;
  title: string;
  district: string;
  meta: string;
  img: string;
  ph: string;
  fs: string;
}

export const BENTO: BentoItem[] = [
  {
    area: "a",
    type: "Квартира",
    badge: "Новое",
    title: "Стильная видовая квартира в клубном доме",
    district: "Золотой квадрат",
    meta: "82 м² · 1 спальня · 16/18 этаж",
    img: "/images/catalog/1.jpg",
    ph: "Интерьер · LOT_1",
    fs: "clamp(28px,3vw,40px)",
  },
  {
    area: "c",
    type: "Пентхаус",
    badge: "Старт продаж",
    title: "Пентхаус без отделки с панорамными окнами",
    district: "Джал",
    meta: "187 м² · 21/21 этаж",
    img: "/images/catalog/3.jpg",
    ph: "Интерьер · LOT_3",
    fs: "30px",
  },
  {
    area: "b",
    type: "Квартира",
    badge: "Продажа",
    title: "Просторная квартира с видом на горы",
    district: "Восток-5",
    meta: "172 м² · 3 спальни",
    img: "/images/catalog/2.jpg",
    ph: "Гостиная · LOT_2",
    fs: "26px",
  },
  {
    area: "d",
    type: "Дом",
    badge: "Загородная",
    title: "Коттедж в европейском стиле у предгорий",
    district: "Кой-Таш",
    meta: "214 м² · 10 соток",
    img: "/images/catalog/6.jpg",
    ph: "Интерьер дома · HOUSE_1",
    fs: "26px",
  },
  {
    area: "e",
    type: "Квартира",
    badge: "Продажа",
    title: "Светлая квартира с готовым ремонтом",
    district: "Асанбай",
    meta: "69 м² · 2 спальни",
    img: "/images/catalog/4.jpg",
    ph: "Гостиная · LOT_4",
    fs: "26px",
  },
  {
    area: "f",
    type: "Аренда",
    badge: "Аренда",
    title: "Апартаменты с панорамными окнами",
    district: "Южная магистраль",
    meta: "84 м² · 20 этаж",
    img: "/images/catalog/8.jpg",
    ph: "Гостиная · LOT_6",
    fs: "26px",
  },
];

export const STATS = [
  { n: "100 000+ м²", l: "реализовано командой" },
  { n: "4 страны", l: "международный опыт" },
  // Скрыто вместе с каталогом (SHOW.catalog): сейчас объекты — это 6 ЖК.
  ...(SHOW.catalog ? [{ n: "500+", l: "объектов в базе" }] : []),
];

export const WHY = [
  {
    n: "01",
    t: "Юридическая проверка каждого объекта",
    d: "Проверяем собственников, обременения и историю перехода прав до внесения задатка.",
  },
  {
    n: "02",
    t: "Сопровождение от показа до регистрации",
    d: "Один агент ведёт сделку целиком: показы, переговоры, договор, регистрация в ГРС.",
  },
  {
    n: "03",
    t: "Беспроцентная рассрочка напрямую с застройщиком",
    d: "Подбираем объект индивидуально под запрос клиента, договор заключается напрямую с застройщиком.",
  },
  {
    n: "04",
    t: "База объектов, которых нет в открытом доступе",
    d: "С нами сделка безопаснее: у нас эксклюзивные контракты с застройщиками и условия, которых нет у рядовых агентств и компаний.",
  },
];

export const AGENTS = [
  { n: "Бегимай", r: "Старший агент, новостройки", x: "-10%" },
  { n: "Нурсултан", r: "Эксперт по загородной недвижимости", x: "-24%" },
  { n: "Айжан", r: "Аренда жилья", x: "-38%" },
  { n: "Адилет", r: "Коммерческая недвижимость", x: "-52%" },
  { n: "Камила", r: "Юрист по сделкам", x: "-66%" },
  { n: "Эрлан", r: "Ипотечный брокер", x: "-80%" },
].map((a) => ({ ...a, img: TEAM }));

export const VALUES = [
  {
    t: "Честность",
    d: "Называем реальную цену объекта и говорим о недостатках до показа.",
  },
  {
    t: "Скорость",
    d: "Отвечаем в течение 15 минут, подборку готовим в день обращения.",
  },
  {
    t: "Безопасность сделки",
    d: "Юрист проверяет каждый объект, расчёты проходят через банковскую ячейку или аккредитив.",
  },
];

export const SERVICES = [
  [
    "Продажа",
    "Готовим объект, выводим на все площадки и в закрытую базу покупателей, ведём переговоры о цене.",
  ],
  [
    "Аренда",
    "Ищем и проверяем арендаторов, составляем договор и принимаем объект по акту.",
  ],
  [
    "Оценка стоимости",
    "Сравниваем с реальными сделками в районе, а не с ценами в объявлениях.",
  ],
  [
    "Юридическое сопровождение",
    "Проверяем документы, готовим договор и сопровождаем регистрацию в ГРС.",
  ],
  [
    "Профессиональная фото- и видеосъёмка",
    "Интерьерная съёмка, видеотур и планировка — объект выделяется в ленте.",
  ],
  [
    "Помощь с ипотекой",
    "Работаем с банками-партнёрами, чтобы покупатель мог выйти на сделку быстрее.",
  ],
].map(([t, d], i) => ({ n: "0" + (i + 1), t, d }));

export const OWNER_STEPS = [
  ["Заявка и встреча", "Обсуждаем задачу и сроки, агент приезжает на объект."],
  ["Оценка и договор", "Определяем рыночную цену и фиксируем условия работы."],
  ["Съёмка и реклама", "Фото, видео, тексты и размещение на площадках."],
  ["Показы и переговоры", "Проводим показы и ведём торг за вас."],
  ["Сделка и регистрация", "Безопасные расчёты и регистрация права."],
].map(([t, d], i) => ({ n: i + 1, t, d }));

export const REVIEWS = [
  {
    i: "АС",
    n: "Айгерим С.",
    s: "2GIS",
    t: "Спасибо Бегимай за подбор квартиры в Восток-5. Нашли вариант за две недели, документы проверили до задатка, сделка прошла спокойно.",
  },
  {
    i: "ТК",
    n: "Тимур К.",
    s: "Google",
    t: "Продавали дом в Кок-Жаре. Агент сделал фото, вывел объект на все площадки и продал по цене выше, чем мы рассчитывали.",
  },
  {
    i: "НА",
    n: "Нургуль А.",
    s: "2GIS",
    t: "Покупала квартиру удалённо из Москвы. Всё через видеопоказы и электронную подпись, агент была на связи каждый день.",
  },
  {
    i: "ДМ",
    n: "Данияр М.",
    s: "Google",
    t: "Сняли офис в центре за неделю. Агентство выторговало скидку на первые три месяца аренды.",
  },
];

export const OFFICE_SLIDES = [
  { src: "/images/video/reception-logo.jpg", ph: "Офис · ресепшн · OFFICE_1" },
  { src: "/images/video/meeting-plants.jpg", ph: "Офис · переговорная · OFFICE_2" },
  { src: "/images/video/lounge-meeting.jpg", ph: "Офис · лаунж · OFFICE_3" },
  { src: "/images/video/presentation-room.jpg", ph: "Офис · презентационный зал · OFFICE_4" },
];

export const NAV_LINKS = [
  { t: "Объекты", h: "/#objects", k: "catalog" },
  ...(SHOW.owners ? [{ t: "Собственникам", h: "/owners", k: "owners" }] : []),
  { t: "О компании", h: "/about", k: "about" },
  { t: "Контакты", h: "/contacts", k: "contacts" },
];

export const ADDRESS_STREET = "ул. Панфилова, 89";
export const ADDRESS = `г. Бишкек, ${ADDRESS_STREET}`;
// Офис на карте (координаты от владельца сайта): [долгота, широта].
export const OFFICE_LNGLAT: [number, number] = [74.600061, 42.857602];
export const OFFICE_ROUTE = "https://2gis.kg/bishkek/geo/74.600061,42.857602";
export const PHONE = "+996 500 120 119";
export const PHONE_HREF = "tel:+996500120119";
export const WHATSAPP = "https://wa.me/996500120119";
export const TELEGRAM = "https://t.me/alatoo_realty";
export const INSTAGRAM = "https://www.instagram.com/alatoo_broker_club?bqrl=Y3oyd3RlcDM2eGo4&utm_source=qr";

export const SPECS_2 = [
  ["Общая площадь", "172 м²"],
  ["Кухня-гостиная", "48 м²"],
  ["Спальни", "3"],
  ["Санузлы", "2"],
  ["Этаж", "16 из 20"],
  ["Высота потолков", "3,1 м"],
  ["Ремонт", "Дизайнерский"],
  ["Год постройки", "2023"],
  ["Парковка", "Подземная"],
  ["Документы", "Красная книга"],
].map(([k, v]) => ({ k, v }));

export const INFRA_2 = [
  ["Ботанический сад", "6 мин пешком"],
  ["Школа и детский сад", "8 мин"],
  ["Супермаркет", "4 мин"],
  ["Фитнес-клуб", "5 мин"],
  ["Остановка транспорта", "3 мин"],
  ["Центр города", "15 мин на авто"],
].map(([t, d]) => ({ t, d }));
