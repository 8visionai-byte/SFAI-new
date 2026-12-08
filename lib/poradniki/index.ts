/**
 * REJESTR PORADNIKÓW — single source of truth dla silnika poradników evergreen.
 *
 * Wzorzec 1:1 z lib/blog/index.ts. Importuje moduły poradników (każdy = jeden
 * obiekt `Poradnik`) i eksportuje:
 *  - PORADNIKI: tablica posortowana malejąco po dacie (najnowszy pierwszy),
 *  - PORADNIKI_SLUGS: lista slugów (do generateStaticParams = SSG każdej strony),
 *  - getPoradnikBySlug(slug): getter po slug (zwraca Poradnik | undefined).
 *
 * Dodanie poradnika = jeden import + jeden wpis w tablicy PORADNIKI_RAW. Trasa,
 * sitemap-hook (gdy podłączony) i SSG biorą się z tego rejestru automatycznie.
 * Konwencja slug: małe litery, myślniki, bez polskich znaków, bez końcowego slasha.
 *
 * STATUS: 4 poradniki evergreen z pełną treścią. Tematy bez kanibalizacji
 * z istniejącym blogiem (wpis „ile kosztuje wdrożenie AI w małej firmie" zostaje na
 * blogu; tu są chatbot, biuro rachunkowe, AI agent i cennik automatyzacji —
 * węższe money queries).
 */
import type { Poradnik } from './types';

import { ileKosztujeChatbotDlaFirmy } from './poradniki/ile-kosztuje-chatbot-dla-firmy-2026';
import { aiWBiurzeRachunkowym } from './poradniki/ai-w-biurze-rachunkowym-jakie-procesy-zautomatyzowac';
import { ileKosztujeWdrozenieAiAgenta } from './poradniki/ile-kosztuje-wdrozenie-ai-agenta-dla-firmy';
import { ileKosztujeAutomatyzacjaAiWFirmie } from './poradniki/ile-kosztuje-automatyzacja-ai-w-firmie';
/* Fala 2 SEO (2026-11-03): intencja informacyjna „co to jest voicebot",
   oferta i ceny zostają na /uslugi/voiceboty i /uslugi/voiceboty/cennik. */
import { coToJestVoicebot } from './poradniki/co-to-jest-voicebot';
/* 2026-11-04 (analiza konkurencji 03.11): bliźniak poradnika o voicebocie. */
import { coToJestChatbot } from './poradniki/co-to-jest-chatbot';
/* 2026-12-01 (pomiar tygodniowy, plan poradników z raportu 23.11, temat nr 2):
   pytania „ile czasu trwa wdrożenie agenta AI" miały ok. 175 wyświetleń
   i 0 kliknięć, rozłożone na dwie strony usług bez własnej odpowiedzi. */
import { ileTrwaWdrozenieAi } from './poradniki/ile-trwa-wdrozenie-ai';
/* 2026-12-02 (strony, które spadają w GSC tydzień po tygodniu): przy frazach
   „wdrożenie ai w firmie" i „audyt ai" szczyt Google.pl zajmują poradniki,
   a my mieliśmy tam tylko strony ofert. Dwa poradniki jako drugi typ strony. */
import { jakWdrozycAiWFirmie } from './poradniki/jak-wdrozyc-ai-w-firmie';
import { audytAiCoToJest } from './poradniki/audyt-ai-co-to-jest';
/* 2026-12-08 (pomiar tygodniowy, partia pod frazy z progu pierwszej strony,
   plan poradników z raportu 23.11, punkt B1): pięć tematów, przy których
   szczyt Google.pl zajmują poradniki, a my nie mieliśmy własnej strony. */
import { jakStworzycAgentaAi } from './poradniki/jak-stworzyc-agenta-ai';
import { jakWybracAgencjeAi } from './poradniki/jak-wybrac-agencje-ai';
import { voicebotCzyChatbot } from './poradniki/voicebot-czy-chatbot';
import { n8nCzyMake } from './poradniki/n8n-czy-make';
import { ocrFakturAKsef } from './poradniki/ocr-faktur-a-ksef';

export type {
  Poradnik,
  KategoriaPoradnika,
  LinkKrzyzowy,
  Blok,
  PostFaq,
} from './types';

/**
 * Surowa lista wpisanych poradników (kolejność deklaracji nieistotna — i tak
 * sortujemy po dacie). Dodajesz poradnik = dopisujesz import i wpis tutaj.
 */
const PORADNIKI_RAW: readonly Poradnik[] = [
  ileKosztujeChatbotDlaFirmy,
  aiWBiurzeRachunkowym,
  ileKosztujeWdrozenieAiAgenta,
  ileKosztujeAutomatyzacjaAiWFirmie,
  coToJestVoicebot,
  coToJestChatbot,
  ileTrwaWdrozenieAi,
  jakWdrozycAiWFirmie,
  audytAiCoToJest,
  jakStworzycAgentaAi,
  jakWybracAgencjeAi,
  voicebotCzyChatbot,
  n8nCzyMake,
  ocrFakturAKsef,
];

/**
 * Wszystkie poradniki, posortowane malejąco po dacie publikacji (najnowszy
 * pierwszy) = kolejność na liście /poradniki. Sort stabilny i deterministyczny
 * (ten sam wynik przy każdym buildzie). Porównanie stringów ISO YYYY-MM-DD działa
 * leksykograficznie = chronologicznie.
 */
export const PORADNIKI: readonly Poradnik[] = [...PORADNIKI_RAW].sort((a, b) =>
  a.data < b.data ? 1 : a.data > b.data ? -1 : 0
);

/**
 * Slugi wszystkich poradników — wprost do generateStaticParams (SSG każdej strony).
 * Pochodzą z `slug` każdego modułu, więc nie ma rozjazdu rejestr <-> plik <-> trasa.
 */
export const PORADNIKI_SLUGS: readonly string[] = PORADNIKI.map((p) => p.slug);

/** Indeks slug -> Poradnik (O(1) lookup w getterze, budowany raz na moduł). */
const BY_SLUG: ReadonlyMap<string, Poradnik> = new Map(
  PORADNIKI.map((p) => [p.slug, p])
);

/**
 * Getter po slug. Zwraca `undefined`, gdy slug nieznany — trasa woła wtedy
 * notFound() (404), więc do sitemapy nie trafi martwy URL.
 */
export function getPoradnikBySlug(slug: string): Poradnik | undefined {
  return BY_SLUG.get(slug);
}
