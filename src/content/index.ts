import bn from "./bn";
import en from "./en";
import { DEFAULT_LANG, LANGS, type Dict, type Lang } from "./types";

const dicts: Record<Lang, Dict> = { bn, en };

export function isLang(value: string): value is Lang {
  return (LANGS as string[]).includes(value);
}

export function getDict(lang: Lang): Dict {
  return dicts[lang];
}

export { DEFAULT_LANG, LANGS };
export type { Dict, Lang };
