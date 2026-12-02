import { en } from "./en";
import { id } from "./id";
import type { Dictionary, Locale } from "./types";

/**
 * Bahasa utama aplikasi. Ubah ke "en" atau sambungkan dengan routing/cookie
 * ketika ingin mengaktifkan multi-bahasa penuh di fase berikutnya.
 */
export const DEFAULT_LOCALE: Locale = "id";

const dictionaries: Record<Locale, Dictionary> = {
  id,
  en,
};

export function getDictionary(locale: Locale = DEFAULT_LOCALE): Dictionary {
  return dictionaries[locale] ?? dictionaries[DEFAULT_LOCALE];
}

export type { Dictionary, Locale };
