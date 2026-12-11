import type { ImageMetadata } from "astro";
import type { CollectionEntry } from "astro:content";
import kategorienData from "../data/kategorien.json";

export const SITE_URL = "https://www.graggaber-ansperger.at";

export type World = "ga" | "bv" | "gs";

/** Die drei Firmenwelten: Farben, Bereichsnavigation, Anruf-Knopf */
export const WORLDS: Record<World, {
  logo: string; name: string; tel: string; call: string; home: string;
  links: [string, string][]; cta: [string, string];
}> = {
  ga: {
    logo: "logo-ga", name: "Erdbau", tel: "+4364742421", call: "Erdbau anrufen", home: "/erdbau/",
    links: [["Leistungen", "/erdbau/#leistungen"], ["Referenzen", "/erdbau/#erdbau-referenzen"], ["Gerätepark", "/erdbau/#geraetepark"], ["Jobs", "/erdbau/#jobs"]],
    cta: ["Projekt anfragen", "/erdbau/#erdbau-anfrage"],
  },
  bv: {
    logo: "logo-lbv", name: "Baumaschinen mieten", tel: "+4367683977100", call: "Verleih anrufen", home: "/baumaschinen-mieten/",
    links: [["Mietkatalog", "/baumaschinen-mieten/#katalog"], ["Ablauf", "/baumaschinen-mieten/#ablauf"], ["Transport", "/baumaschinen-mieten/#transport"], ["FAQ", "/baumaschinen-mieten/#faq"]],
    cta: ["Maschine anfragen", "/baumaschinen-mieten/#miet-anfrage"],
  },
  gs: {
    logo: "logo-luges", name: "Getränke & Events", tel: "+436474242116", call: "Getränke anrufen", home: "/getraenke-events/",
    links: [["Gastro & Hotels", "/getraenke-events/#gastro"], ["Eventpakete", "/getraenke-events/#eventpakete"], ["Leihinventar", "/getraenke-events/#leihinventar"], ["Marken", "/getraenke-events/#sortiment"]],
    cta: ["Fest anfragen", "/getraenke-events/#fest-anfrage"],
  },
};

export const KATEGORIEN: { id: string; label: string }[] = kategorienData;

/** Kategorie-Symbole im Katalogfilter */
export const CAT_IMG: Record<string, string | null> = {
  alle: null, bagger: "cut-tb260", radlader: "cut-wa80m", verdichten: "cut-bw80",
  transport: "cut-anh", strom: "cut-qas", zubehoer: "cut-ug08",
};

/* ---------- Bilder ---------- */
const IMAGES = import.meta.glob<ImageMetadata>("../assets/img/**/*.{jpg,jpeg,png}", { eager: true, import: "default" });

/** Bild nach Schlüssel wie im Entwurf: "hero-erdbau", "cut-tb210r", "b/0-Goesser" */
export function img(key: string): ImageMetadata {
  for (const ext of ["jpg", "png", "jpeg"]) {
    const hit = IMAGES[`../assets/img/${key}.${ext}`];
    if (hit) return hit;
  }
  throw new Error(`Bild nicht gefunden: ${key}`);
}

/* ---------- Text ---------- */
export const esc = (s: unknown) =>
  String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

/** Platzhalter wie [NAME] gelb markieren (wie im Entwurf) */
export const ph = (s: unknown) => esc(s).replace(/\[([^\]]+)\]/g, '<span class="ph">[$1]</span>');

export const fmtDate = (d: string) => (/^\d{4}-\d{2}-\d{2}/.test(d) ? d.slice(0, 10).split("-").reverse().join(".") : d);

/** 1210 → "€ 1.210", 27.5 → "€ 27,50" */
export function euro(n: number): string {
  const [int, dec] = n.toFixed(2).split(".");
  const i = int.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return dec === "00" ? `€ ${i}` : `€ ${i},${dec}`;
}

/* ---------- Maschinen ---------- */
export type Maschine = CollectionEntry<"maschinen">;

export const machineUrl = (m: Maschine) => `/baumaschinen-mieten/${m.id}/`;

export function preise(m: Maschine): string[] {
  const d = m.data;
  return [d.preis_tag, d.preis_woche, d.preis_monat].filter((p): p is number => typeof p === "number").map(euro);
}

export const sortMachines = (list: Maschine[]) =>
  [...list].sort((a, b) => a.data.reihenfolge - b.data.reihenfolge || a.data.name.localeCompare(b.data.name, "de"));

export const tel = (n: string) => `tel:${n}`;
