import { getCollection } from "astro:content";
import marken from "../data/marken.json";
import { sortMachines } from "./site";

export const allMachines = async () => sortMachines(await getCollection("maschinen"));
/** „Über 120 Marken“ – auf Zehner abgerundet wie im Entwurf */
export const brandCount = Math.floor(marken.flatMap((k) => k.marken).length / 10) * 10;
