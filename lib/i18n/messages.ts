import type { Locale } from "./config";
import { en, type Messages } from "./messages-en";
import { de } from "./messages-de";
import { fr } from "./messages-fr";
import { it } from "./messages-it";
import { es } from "./messages-es";
import { da } from "./messages-da";
import { sv } from "./messages-sv";
import { no } from "./messages-no";
import { fi } from "./messages-fi";

export type { Messages } from "./messages-en";

const messages: Record<Locale, Messages> = { en, de, fr, it, es, da, sv, no, fi };

/** Load the UI dictionary for a locale (server-side). */
export function getMessages(locale: Locale): Messages {
  return messages[locale];
}
