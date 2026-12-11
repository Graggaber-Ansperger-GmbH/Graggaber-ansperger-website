import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

/** Das CMS speichert leere Felder teils als "" – das wie "nicht gesetzt" behandeln. */
const leer = <T extends z.ZodType>(s: T) =>
  z.preprocess((v) => (v === "" || v === null ? undefined : v), s.optional());

/**
 * Das CMS speichert den Status lesbar („🟢 Verfügbar“, „🟡 Auf Anfrage“, „🔴 Vermietet“),
 * damit die Maschinenliste im CMS übersichtlich ist. Für die Website wird daraus der interne Schlüssel.
 */
const statusKey = (v: unknown) => {
  const t = String(v ?? "").toLowerCase();
  if (t.includes("verf")) return "verfuegbar";
  if (t.includes("vermiet")) return "vermietet";
  if (t.includes("anfrage")) return "anfrage";
  return v;
};

/**
 * Mietkatalog: eine JSON-Datei pro Maschine in src/content/maschinen/.
 * Wird im CMS unter /admin gepflegt. Der Dateiname ist die URL der Maschine.
 */
const maschinen = defineCollection({
  loader: glob({ pattern: "*.json", base: "./src/content/maschinen" }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      kategorie: z.enum(["bagger", "radlader", "verdichten", "transport", "strom", "zubehoer"]),
      einsatz: z.string(),
      status: z.preprocess(statusKey, z.enum(["verfuegbar", "anfrage", "vermietet"]).default("anfrage")),
      vermietet_bis: leer(z.coerce.string()),
      preis_tag: z.coerce.number(),
      preis_woche: leer(z.coerce.number()),
      preis_monat: leer(z.coerce.number()),
      technische_daten: z
        .array(z.object({ bezeichnung: z.string(), wert: z.coerce.string() }))
        .default([]),
      bild: leer(image()),
      beliebt: z.boolean().default(false),
      reihenfolge: z.coerce.number().default(999),
    }),
});

export const collections = { maschinen };
