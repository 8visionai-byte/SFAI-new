# Wydajność i pierwszy ekran: dlaczego ludzie wchodzą na minutę i wychodzą

Data pomiaru: 2026-11-23, produkcja `https://www.simplefast.ai` (wdrożenie `dpl_Ge7yDbC6dV8x8tBzPx7YZrGWvHjH`).
Tryb: tylko odczyt. Zero zmian w kodzie, zero commitów, nic nie wysłano formularzem.

Oznaczenia w całym raporcie:
- **[ZMIERZONE]** uruchomiony pomiar na produkcji (Lighthouse albo przeglądarka sterowana playwright-cli),
- **[KOD]** odczytane z kodu w repo (plik:linia),
- **[NIEZWERYFIKOWANE]** wniosek albo hipoteza bez pomiaru.

## 0. Odpowiedź w trzech zdaniach

1. **Szybkość nie jest główną przyczyną.** Na laptopie (69% ruchu) treść stoi na ekranie po około 0,6-1,0 s, serwer odpowiada w 0,17 s, błędów w konsoli i zasobów 404 jest zero. Na telefonie w teście laboratoryjnym jest średnio (LCP 3,9-4,8 s w symulacji wolnego 4G), ale to 19% ruchu.
2. **Główna przyczyna to pierwszy ekran i droga do kontaktu.** Na stronie głównej (68% wejść) w pierwszym kadrze nie ma ceny, nie ma konkretu i nie ma przycisku z hero. Strona ma 33 ekrany na laptopie i 47 na telefonie, formularz jest na samym dole, a telefon tylko w stopce.
3. **Część „braku konwersji" to dziura w pomiarze.** Przycisk hero na stronie głównej, przycisk w nagłówku i przycisk na dole strony głównej nie mają zdarzeń Umami. `klik_cta_hero` liczy się tylko na podstronach usług.

## 1. Karta wyników (Core Web Vitals)

| Metryka | Wartość | Źródło | Cel | Stan |
|---|---|---|---|---|
| LCP telefon, strona główna | 4,8 s (mediana z 3) | Lab (Lighthouse, symulacja wolnego 4G + CPU x4) | ≤ 2,5 s | Słabo |
| LCP telefon, strony usług | 3,9-4,0 s (mediany z 3) | Lab (Lighthouse) | ≤ 2,5 s | Do poprawy |
| LCP laptop, wszystkie 5 stron | 1,3-1,7 s | Lab (Lighthouse desktop) | ≤ 2,5 s | Dobrze |
| INP | nie zmierzone | brak danych terenowych | ≤ 200 ms | brak |
| CLS przy wejściu | 0-0,022 | Lab (Lighthouse) | ≤ 0,1 | Dobrze |
| Lighthouse Performance telefon | 68 (główna), 81-85 (reszta) | Lab (Lighthouse) | ≥ 90 | Poniżej celu |
| Lighthouse Performance laptop | 92-95 | Lab (Lighthouse) | ≥ 90 | Zaliczone |
| Dane terenowe (prawdziwi użytkownicy, CrUX) | nie zmierzone | brak | | brak |

> Użyte artefakty: 20 raportów Lighthouse JSON w `lh/` (15 mobile, 5 desktop), 3 przebiegi przeglądarki w `pierwszy-ekran-{D,M,T}.json`, 2 przebiegi interakcji w `interakcje-{D,M}.json`, 67 zrzutów w `ekrany/`, raporty z 13.10 w `../naprawa-2026-10-13/lh` i `lh2`.
> Stos: Next.js 15.5 App Router (strony statyczne, prerender), React 19, Tailwind 3, Vercel. GSAP + Lenis doładowywane tylko na ekranach ≥1024 px.

## 2. Tabela pomiarów Lighthouse i porównanie z 13.10 [ZMIERZONE]

Metoda taka sama jak 13.10: Lighthouse z pamięci npx, Edge bez okna, język pl. Wersja 13.5.0 (13.10 była 13.4.1). Telefon: mediana z 3 przebiegów. Laptop: 1 przebieg (`--preset=desktop`).
13.10 mierzono tylko telefon, po 1 przebiegu (strona główna i voiceboty po 2). Laptopa i poradnika 13.10 nie mierzono, więc tam porównania nie ma.

### Telefon (symulacja: wolne 4G, procesor 4x wolniejszy)

| Adres | Wynik | LCP | TBT | CLS | Waga | Element LCP | 13.10: wynik / LCP / TBT / waga |
|---|---|---|---|---|---|---|---|
| `/` | 68 (65, 68, 69) | 4,8 s | 458 ms | 0 | 494 kB | logo 40 px w nagłówku | 52 i 81 / 5,4 s i 4,3 s / 739 i 211 ms / 492 kB |
| `/uslugi/chatboty` | 85 | 4,0 s | 178 ms | 0,021 | 528-533 kB | logo 40 px | 86 / 4,0 s / 73 ms / 524 kB |
| `/uslugi/automatyzacje` | 84 | 3,9 s | 177 ms | 0,022 | 533 kB | logo 40 px | 87 / 3,8 s / 56 ms / 527 kB |
| `/uslugi/voiceboty` | 84 | 4,0 s | 206 ms | 0,021 | 529 kB | logo 40 px | 60 i 83 / 6,6 s i 3,8 s / 209 i 197 ms / 525 kB |
| `/poradniki/ile-kosztuje-wdrozenie-ai-agenta-dla-firmy` | 81 | 4,7 s | 144 ms | 0 | 542 kB | akapit wstępu (lead) | nie mierzono |

### Laptop (bez dławienia procesora)

| Adres | Wynik | LCP | TBT | CLS | Waga | Element LCP | 13.10 |
|---|---|---|---|---|---|---|---|
| `/` | 94 | 1,3 s | 31 ms | 0 | 1245 kB | H1 (maszyna pisania) | nie mierzono |
| `/uslugi/chatboty` | 95 | 1,4 s | 0 ms | 0,003 | 1232 kB | logo 40 px | nie mierzono |
| `/uslugi/automatyzacje` | 95 | 1,3 s | 3 ms | 0,003 | 1234 kB | logo 40 px | nie mierzono |
| `/uslugi/voiceboty` | 94 | 1,3 s | 26 ms | 0,003 | 1233 kB | logo 40 px | nie mierzono |
| poradnik | 92 | 1,7 s | 0 ms | 0 | 1253 kB | H1 | nie mierzono |

### Wniosek z porównania

- **Jest tak samo jak 13.10, ani lepiej, ani gorzej.** Różnice mieszczą się w rozrzucie między przebiegami (13.10 strona główna dała 52 i 81 w dwóch przebiegach z rzędu). Waga stron bez zmian (492 → 494 kB, 524 → 528 kB).
- **Zapisana wcześniej teza „LCP = maszyna pisania, 7,5 s, PSI 73" dziś się nie potwierdza w tej postaci.** Na telefonie Lighthouse za element LCP bierze logo 40 px w nagłówku, a LCP wychodzi 4,6-5,0 s. Na laptopie elementem LCP jest H1, ale łapie się w 1,0-1,3 s, czyli zanim maszyna zacznie pisać. Maszyna pisania nie psuje dziś liczby LCP. Psuje co innego: to, co widzi człowiek (punkt 4.4).
- Dlaczego logo, a nie nagłówek [NIEZWERYFIKOWANE]: nagłówek i wstęp wjeżdżają animacją z przezroczystości, a litery H1 są osobnymi klockami. Chrome takich elementów zwykle nie liczy do LCP. To tłumaczy, czemu „największy element" to 40-pikselowe logo.
- Waga laptopa jest 2,5x większa niż telefonu (1245 vs 494 kB). Z tego 649 kB to 36 zapytań „na zapas" o podstrony z menu (prefetch Next.js) plus około 100 kB GSAP i Lenis. Idzie to z niskim priorytetem, nie blokuje ekranu, ale jest przy każdym wejściu.
- Lokalny TBT bywa zawyżony (maszyna pomiarowa), więc 458 ms na stronie głównej traktuj jako górną granicę.

### Co waży [ZMIERZONE]

| Typ | Telefon | Laptop |
|---|---|---|
| Fonty (6 plików woff2, wszystkie z preload) | 226 kB | 226 kB |
| JavaScript | 164-175 kB | 262 kB |
| HTML | 31-52 kB (po rozpakowaniu 203-382 kB) | to samo |
| CSS (3-4 pliki, blokują pierwszy obraz) | 37 kB | 39 kB |
| Obrazy | 8 kB | 7 kB |
| Prefetch podstron | 0-67 kB | 649-683 kB |

Fonty to prawie połowa wagi na telefonie i wszystkie 6 plików lecą z najwyższym priorytetem przed pierwszym obrazem. To jedyny realny hamulec szybkości na wolnym łączu.

## 3. Pierwszy ekran po 1 s, 3 s i 6 s [ZMIERZONE]

Jak mierzone: playwright-cli, czysty profil, każda strona w świeżym kontekście (jak pierwsza wizyta). Trzy przebiegi:
- **1366x768** laptop, bez dławienia,
- **390x844** telefon, bez dławienia,
- **390x844 + 4G** telefon z dławieniem (opóźnienie 150 ms, 9 Mb/s, procesor 4x wolniejszy), czyli telefon średniej klasy.

Zrzuty: `ekrany/<strona>-<1366|390|390-4g>-<1s|3s|6s>.png`, drugi ekran: `...-ekran2.png`.
Czas liczony od kliknięcia w link. Wysyłka do Umami była zablokowana, żeby audyt nie dopisał wizyt do statystyk.

### 3.1 Strona główna `/`

| Chwila | Laptop 1366x768 | Telefon 390 | Telefon 390 + 4G |
|---|---|---|---|
| 1 s | Pełny H1 „Chatboty, voiceboty i automatyzacje AI". Nad nim wielki blob „Zapytaj AI", po lewej 4 kafle ze statystykami rynku (GUS, Eurostat, PIE), po prawej liczniki (Usługi, Produkty, Realizacje...), które dopiero się nabijają. Pod H1 jedna linijka wstępu. | Pół ekranu to blob. Pod nim nadtytuł, pełny H1, 6 linijek wstępu. | Pusty ciemny ekran, tylko logo w pasku. Pierwszy obraz po 1,7 s. |
| 3 s | H1 **skasowany i pisany od nowa**: widać „Chatboty, voiceboty i automaty". | „Chatboty, voiceboty i automatyza" | **„Cha"**. Pełny H1 stał od 1,9 s do 2,9 s, po czym zniknął. |
| 6 s | Pełny H1. Reszta bez zmian. | Pełny H1. | Pełny H1 (dopisany w 4,8 s), kursor jeszcze miga. |

Co widać, a czego nie, w pierwszym kadrze strony głównej:

| Pytanie | Laptop | Telefon |
|---|---|---|
| Czym firma się zajmuje? | Tak, hasłem kategorii (3 słowa). Co konkretnie dostanę: dopiero we wstępie, którego widać 1 linijkę. | Tak, hasłem. Wstęp widać w połowie. |
| Cena? | Nie. Pierwsza cena („od 1790 zł netto") na ekranie **2,1**. | Nie. Pierwsza cena na ekranie **2,8**. |
| Przycisk CTA bez przewijania? | Tylko „Umów diagnozę" w pasku nagłówka. Przycisk hero „Pokaż mi, gdzie tracę czas" jest na wysokości 990 px, czyli **pod zgięciem** (ekran 1,3). | **Żadnego.** Przycisk nagłówka jest ukryty poniżej 640 px. Zostaje menu i okrągły przycisk czatu. Przycisk hero na ekranie 1,7. |
| Telefon? | Nie. Jedyny numer w stopce, ekran **31,2**. | Nie. Stopka, ekran **46**. W menu mobilnym numeru nie ma. |

Długość strony głównej: **25 128 px = 32,7 ekranu** na laptopie, **39 216 px = 46,5 ekranu** na telefonie. 16 sekcji. Formularz diagnozy na samym końcu: nagłówek sekcji z formularzem stoi na ekranie 29,4 (laptop) i 42,3 (telefon), formularz tuż pod nim. Pierwsza wzmianka o realizacji klienta: sekcja „Komu już postawiliśmy AI Agentów?" na ekranie 23,3.

### 3.2 `/uslugi/chatboty`

| Chwila | Laptop | Telefon | Telefon + 4G |
|---|---|---|---|
| 1 s | Okruszki, data aktualizacji, plakietka, pełny H1 „Chatbot AI dla firm, który odpowiada klientom 24/7", wstęp z ceną: „od 1790 zł netto ... do 15000 zł netto ... od 1 do 10 dni roboczych". | To samo, cena w 7. linijce wstępu, na samym dole ekranu, częściowo pod przyciskiem czatu. | Pusty ekran z logo. Pierwszy obraz 1,2 s, H1 widoczny od 1,4 s. |
| 3 s | bez zmian | bez zmian | Pełny H1 i wstęp z ceną. |
| 6 s | bez zmian | bez zmian | bez zmian |

### 3.3 `/uslugi/automatyzacje`

| Chwila | Laptop | Telefon | Telefon + 4G |
|---|---|---|---|
| 1 s | H1 „Automatyzacja procesów w firmie z AI" jeszcze wjeżdża (przezroczystość 0,76). Wstęp z ceną „1990 zł netto, pełne wdrożenie 3000-10000 zł netto". | H1 widoczny, cena w ostatnich linijkach ekranu, częściowo pod przyciskiem czatu. | Pusty ekran z logo. Pierwszy obraz 1,4 s, H1 od 1,6 s. |
| 3 s i 6 s | Pełne, bez zmian. | Pełne. | Pełne. |

### 3.4 `/uslugi/voiceboty`

| Chwila | Laptop | Telefon | Telefon + 4G |
|---|---|---|---|
| 1 s | H1 „Voicebot dla firmy, który odbiera telefon za Ciebie", wstęp z trzema kosztami: „od 2500 zł netto płatne raz, utrzymanie 299 do 1500 zł ... albo 0 zł". Na dole 3 plakietki zaufania. | To samo, cena w środku ekranu, czytelna. | Pusty ekran z logo. Pierwszy obraz 1,2 s, H1 od 1,5 s. |
| 3 s i 6 s | bez zmian | bez zmian | Pełne. |

### 3.5 Wspólne dla trzech stron usług

| Pytanie | Laptop | Telefon |
|---|---|---|
| Czym firma się zajmuje? | Tak, od razu. | Tak. |
| Cena w pierwszym kadrze? | Tak, ale jako zdanie w szarym akapicie, bez wyróżnienia. Kafel „od 1790 zł" jest dopiero na drugim ekranie. | Tak, w akapicie. |
| Przycisk CTA bez przewijania? | Tylko „Umów diagnozę" w nagłówku. Przycisk hero na ekranie **1,22**. | **Żadnego.** Przycisk hero na ekranie **1,33**. |
| Dokąd prowadzi przycisk hero? | Do kotwicy `#diagnoza`, czyli **skok na sam dół strony** (ekran 13,9), gdzie stoi drugi przycisk o tej samej nazwie. Dopiero on prowadzi do `/kontakt`. Formularza na stronie usługi nie ma. | To samo, skok na ekran 19. |
| Czas wdrożenia? | Chatboty: w pierwszym kadrze. Automatyzacje: ekran 14,8. Voiceboty: ekran 8,4. | Chatboty: pierwszy kadr. Automatyzacje: 22. Voiceboty: 10,8. |
| Przykład realizacji (link)? | Chatboty: ekran 11,9. Automatyzacje: 16,2 (historia klienta w treści od 2,3). Voiceboty: brak linku. | 16,3 / 23,9 / brak. |
| Telefon? | Tylko stopka: ekran 14,9 / 20,1 / 15,6. | Tylko stopka: 21,5 / 30,2 / 22,3. |

Długość: chatboty 16,4 ekranu (laptop) i 22 (telefon), automatyzacje 21,7 i 30,7, voiceboty 17,1 i 22,8.

### 3.6 Poradnik „ile kosztuje wdrożenie agenta AI"

Po 1 s na laptopie i telefonie: okruszki, kategoria „Koszty i wycena", H1 „Ile kosztuje agent AI dla firmy? Cennik wdrożenia 2026", wstęp: „Agent AI kosztuje więcej niż chatbot... Cenę liczymy od wartości...". **Żadnej kwoty w pierwszym kadrze.** Pierwsza kwota („od 1790 zł netto ... gotowego w 1-2 dni robocze") jest na ekranie 1,2. Telefon + 4G: pierwszy obraz 1,9 s, H1 od 2,3 s.

### 3.7 Formularz i droga do niego

- Formularz `/kontakt` [ZMIERZONE, przeklikane do kroku 3, bez wysyłki]: **3 kroki**. Krok 1: wybór jednej z 5 potrzeb (kliknięcie od razu przenosi dalej). Krok 2: 2 listy wyboru (branża, wielkość zespołu, nieobowiązkowe). Krok 3: imię, „telefon lub e-mail", zgoda, przycisk „Umów moją bezpłatną diagnozę". Razem 5 pól i 1 zgoda, 3 obowiązkowe. Jest też link do kalendarza. **Sam formularz jest prosty.**
- Na laptopie formularz, e-mail i telefon mieszczą się w pierwszym kadrze `/kontakt`. Na telefonie w pierwszym kadrze jest klikalny numer i e-mail, formularz zaczyna się na ekranie 1,2.
- Problem jest przed formularzem. Ze strony usługi droga wygląda tak: przewiń do przycisku hero (pod zgięciem) → klik → skok na dół strony → drugi klik w identyczny przycisk → nowa strona → 3 kroki. To **2 kliknięcia i przeładowanie, zanim człowiek zobaczy pierwsze pytanie**.
- Telefon na komórce [ZMIERZONE]: klikalny `tel:` istnieje tylko w stopce i na `/kontakt`. W menu mobilnym są 23 linki i zero numeru. Przyklejone elementy: pasek z logo i menu (64 px) oraz okrągły przycisk czatu „Zapytaj AI" 68x68 w prawym dolnym rogu. Przyklejonego przycisku kontaktu nie ma.

## 4. Przyczyny odrzuceń, od najbardziej prawdopodobnej

Uczciwe zastrzeżenie: nie mam nagrań sesji ani głębokości przewijania, więc kolejność to ocena na podstawie pomiarów i kodu, nie dowód przyczynowy. Punkt 6.1 mówi, jak to zmierzyć.

### 4.1 [KRYTYCZNE] Strona główna w pierwszym kadrze nie daje powodu, żeby zostać

- **Obszar:** pierwszy ekran / treść
- **Dowód:** [ZMIERZONE] `ekrany/home-1366-1s.png`, `home-390-1s.png`, `pierwszy-ekran-D.json`. Na 1366x768 H1 zajmuje 539-706 px, przycisk hero stoi na 990 px. Pierwsza cena na ekranie 2,1 (laptop) i 2,8 (telefon).
- **Kod:** `components/sections/Hero.tsx:184` (slot bloba: 420 px na telefonie, do 75% wysokości okna na laptopie), `:229-231` (kafle ze statystykami rynku), `:244` (przycisk dopiero po wstępie i kaflach), `:277-279` (liczniki).
- **Opis:** najcenniejsze miejsce strony zajmują blob, statystyki o rynku („3,3% polskich firm używa AI") i liczniki zawartości serwisu („14 usług, 17 wiedza"). Żadna z tych rzeczy nie mówi klientowi, co dostanie, za ile i co ma kliknąć. 68% wejść ląduje tutaj.
- **Wpływ:** potencjalny, wysoki.

### 4.2 [KRYTYCZNE] Kontakt jest na końcu bardzo długiej strony, a telefonu praktycznie nie ma

- **Dowód:** [ZMIERZONE] strona główna 32,7 / 46,5 ekranu, sekcja z formularzem od ekranu 29,4 / 42,3, telefon na 31,2 / 46. Strony usług: formularza brak, telefon na ekranie 15-30. Menu mobilne bez numeru (`interakcje-M.json`, `ekrany/home-390-menu.png`).
- **Kod:** `app/page.tsx:97-130` (16 sekcji), `components/sections/FinalneCTA.tsx:95` (formularz), `components/layout/Footer.tsx:168` (jedyny `tel:` poza `/kontakt`), `components/layout/HeaderClient.tsx:126` (przycisk nagłówka ma `hidden sm:inline-flex`, więc na telefonie znika).
- **Wpływ:** potencjalny, wysoki. Firma sprzedaje voiceboty „które odbierają telefon", a klient na komórce nie ma jak zadzwonić bez 46 ekranów przewijania.

### 4.3 [WYSOKIE] Przycisk hero na stronach usług prowadzi donikąd

- **Dowód:** [ZMIERZONE] `interakcje-D.json` i `interakcje-M.json`: przed kliknięciem `href="#diagnoza"`, po kliknięciu `scrollY` 10 704 (ekran 13,9), formularza w oknie brak, jedyny link to „Pokaż mi, gdzie tracę czas → /kontakt". Zrzut: `ekrany/chatboty-1366-po-cta-hero.png`.
- **Kod:** `lib/uslugi/chatboty.ts:381`, `lib/uslugi/voiceboty.ts:512`, `lib/uslugi/automatyzacje.ts:623` i jeszcze 37 plików w `lib/uslugi/` (razem 40 z `href: '#diagnoza'`), cel kotwicy: `components/uslugi/ServiceCTA.tsx:13`, drugi przycisk: `:29`.
- **Opis:** człowiek klika „Pokaż mi, gdzie tracę czas" i zamiast pytania dostaje skok przez całą stronę do przycisku o tej samej nazwie. Do tego sam przycisk jest pod zgięciem. To tłumaczy 3 kliknięcia `klik_cta_hero` i 3 `klik_cta_dol` w 90 dni: kto kliknął pierwszy, musiał kliknąć drugi.
- Na zrzucie po skoku widać też pusty kwadracik nad przyciskiem (wygląda jak niewyrenderowana ikona) [NIEZWERYFIKOWANE, do obejrzenia w prawdziwym Chrome].
- **Wpływ:** potencjalny, wysoki dla konwersji ze stron usług.

### 4.4 [WYSOKIE] Maszyna pisania kasuje nagłówek, który już było widać

- **Dowód:** [ZMIERZONE] znaczniki czasu z przeglądarki:

| | H1 pełny pierwszy raz | Kasowanie i start pisania | H1 znów pełny | Kursor gaśnie |
|---|---|---|---|---|
| Laptop | 0,8 s | 1,5 s | 3,3 s | 4,7 s |
| Telefon | 0,7 s | 1,4 s | 3,2 s | 4,6 s |
| Telefon + 4G | 1,9 s | 2,9 s | 4,8 s | 6,2 s |

  Zrzuty: `home-1366-3s.png` („automatyz"), `home-390-4g-3s.png` („Cha").
- **Kod:** `components/motion/WritingTrigger.tsx:122-125` (start 700 ms po uruchomieniu skryptów), `:49` (dodaje `is-typing`), `:38` (48 ms na znak, 34 znaki), `app/globals.css:1708-1710` (nienapisane litery dostają przezroczystość 0).
- **Opis:** pełny tekst H1 **już jest** w HTML od pierwszej klatki (to działa i tak ma zostać). Kłopot: skrypt po chwili go chowa i wypisuje od nowa. Przez około 2 sekundy jedyne zdanie mówiące, czym firma się zajmuje, jest niepełne. Na słabszym telefonie w 3. sekundzie widać trzy litery.
- **Wpływ:** potencjalny, średni do wysokiego. Na liczby Lighthouse nie wpływa.
- Animacja jest sygnaturą marki i zostaje. Warianty do decyzji w punkcie 5.2.

### 4.5 [ŚREDNIE] Poradnik o kosztach: tytuł obiecuje kwotę, pierwszy kadr jej nie pokazuje

- **Dowód:** [ZMIERZONE] tytuł „Ile kosztuje agent AI dla firmy? **Od 2500 zł**", opis „**Od 1790 zł** netto za jedno zadanie, w telefonie od 2500 zł", pierwszy kadr: zero kwot, pierwsza kwota na ekranie 1,2. Zrzut `ekrany/poradnik-1366-1s.png`.
- **Kod:** `lib/poradniki/poradniki/ile-kosztuje-wdrozenie-ai-agenta-dla-firmy.ts:84` (tytuł), `:87` (opis), `:61` (wstęp).
- **Opis:** ktoś wpisał „ile kosztuje wdrożenie agenta ai", w Google widział kwotę, po wejściu czyta, że „cenę liczymy od wartości". Odpowiedź jest tuż pod zgięciem, ale tego nie wie. Dodatkowo tytuł i opis podają dwie różne kwoty startowe.

### 4.6 [ŚREDNIE] Telefon w laboratorium: LCP 3,9-4,8 s, strona główna 68 punktów

- **Dowód:** [ZMIERZONE] tabela w punkcie 2. Przy dławieniu 4G pierwszy obraz po 1,2-1,9 s, do tego czasu pusty ciemny ekran z logo.
- **Kod:** `app/layout.tsx:21-42` (3 rodziny fontów: Inter 4 grubości, Plus Jakarta Sans 5, JetBrains Mono 2, każda w latin i latin-ext, razem 6 plików 226 kB z preload).
- **Opis:** na wolnym łączu fonty ścigają się z resztą o pasmo. Na stronie głównej dochodzi 2010 elementów w DOM i 382 kB HTML po rozpakowaniu.
- **Wpływ:** potencjalny, średni. Dotyczy 19% ruchu. Na laptopie problemu nie ma.

### 4.7 [ŚREDNIE] Pomiar konwersji ma dziury, więc „prawie zero zdarzeń" jest zaniżone

- **Kod:** `components/sections/Hero.tsx:244` (główny przycisk strony głównej bez `data-umami-event`), `components/layout/HeaderClient.tsx:126` i `:228` (przycisk nagłówka bez zdarzenia), `components/sections/FinalneCTA.tsx:57` (bez zdarzenia). Zdarzenia są tylko w `components/uslugi/ServiceHero.tsx:512` i `components/uslugi/ServiceCTA.tsx:29`.
- **Opis:** 68% wejść trafia na stronę główną, gdzie żadne kliknięcie w CTA nie jest liczone. Dwa z trzech przycisków hero strony głównej (`Hero.tsx:248`, `:251`) i przycisk hero usług to kotwice w obrębie strony, więc kliknięcie nie robi nowej odsłony. Taka wizyta liczy się w Umami jako odrzucenie, nawet jeśli człowiek czytał 3 minuty. Współczynnik 70% jest przez to częściowo sztuczny [NIEZWERYFIKOWANE, wynika z definicji odrzucenia w Umami].

### 4.8 [NISKIE] Laptop: przesunięcia układu przy przewijaniu i 649 kB pobierane na zapas

- **Dowód:** [ZMIERZONE, laboratoryjnie] przewijanie kółkiem po stronie głównej na 1366 px: dwa przesunięcia po 0,989 w sekcji `#jak-to-dziala-pin` (przypięta sekcja GSAP), suma 3,5. Na `/uslugi/chatboty` suma 1,08 w okolicy 5 250 px. Na telefonie suma 0,03, czyli problem tylko z warstwą GSAP/Lenis.
- **Kod:** `components/sections/JakToDziala.tsx:53`, `components/motion/MotionOrchestrator.tsx:412-413` (`pin: true`, `scrub: 0.6`).
- **Opis:** przypinanie sekcji bywa liczone przez Chrome jako przesunięcie, choć oko go nie widzi. Nie wiem, czy użytkownik widzi tu skok [NIEZWERYFIKOWANE, trzeba obejrzeć w prawdziwym Chrome]. Przy wejściu CLS jest 0, więc na odrzucenia to raczej nie wpływa.
- Osobno: 36 zapytań prefetch = 649 kB przy każdym wejściu z laptopa (linki w menu i stopce).

### 4.9 Co NIE jest przyczyną [ZMIERZONE]

- Błędy w konsoli: 0 na wszystkich 5 stronach, w 3 przebiegach.
- Zasoby 404 i nieudane żądania: 0.
- Serwer: odpowiedź w 0,16-0,18 s, kompresja Brotli, strony statyczne z pamięci Vercela (`X-Vercel-Cache: HIT`).
- Baner cookies, wyskakujące okna, nakładki: brak. Jedyny pływający element to przycisk czatu 68x68. Na telefonie zasłania kilka słów akapitu z ceną (`ekrany/automatyzacje-390-6s.png`, `chatboty-390-1s.png`).
- Przesunięcia układu przy wejściu: 0-0,022 (dobrze).
- Poziomy pasek przewijania na 390 px: brak.
- Ciężkie obrazy: brak (8 kB). Wyjątek: `app/icon.png` waży 103 kB i jest pobierany jako ikona karty.
- Skrypty obce: tylko Umami (5 kB, na końcu).

## 5. Poprawki posortowane po „zysk / koszt"

### 5.1 Bezpieczne, bez zmiany wyglądu

| Nr | Poprawka | Plik | Zysk | Koszt |
|---|---|---|---|---|
| B1 | Dodać zdarzenia Umami do przycisków, które ich nie mają: hero strony głównej, nagłówek (desktop i menu mobilne), dół strony głównej, dwie kotwice hero. | `components/sections/Hero.tsx:244,248,251`, `components/layout/HeaderClient.tsx:126,228`, `components/sections/FinalneCTA.tsx:57` | Wysoki: po 2 tygodniach wiadomo, czy ludzie klikają, czy nie. Bez tego każda dalsza decyzja jest na ślepo. | 15 min |
| B2 | Dodać zdarzenie głębokości przewijania (25/50/75/100%) raz na wizytę. | nowy mały komponent obok `components/analytics/ZrodloWejscia.tsx`, montaż w `app/layout.tsx:146` | Wysoki: pokaże, do której sekcji ludzie dochodzą. | 30-45 min |
| B3 | Przycisk hero na stronach usług ma prowadzić prosto do `/kontakt` zamiast do kotwicy na dole. Wygląd bez zmian, zmienia się tylko cel. Dotyczy 40 plików danych, więc najprościej nadpisać w jednym miejscu. Uwaga: to zmienia zachowanie przycisku, potwierdź jednym słowem. | `components/uslugi/ServiceHero.tsx:511` (albo 40 plików `lib/uslugi/**` z `href: '#diagnoza'`); sprawdzić też `components/oferta/DrabinaOfert.tsx:51`, `components/sections/Rozwiazanie.tsx:344`, `app/uslugi/architekci-wartosci-ai/page.tsx:237,622` | Wysoki: jedno kliknięcie mniej na drodze do formularza. | 15 min + test |
| B4 | Wyłączyć preload dla fontu JetBrains Mono (ozdobny, drobne etykiety). Font dalej się ładuje, tylko nie ściga się z treścią. | `app/layout.tsx:37-42` (`preload: false`) | Średni na telefonie [potencjalny, niezmierzony]. Mono-etykiety mogą mignąć systemowym fontem przez ułamek sekundy. | 5 min + pomiar |
| B5 | Wyłączyć prefetch na linkach menu rozwijanego i stopki. | `components/layout/ServicesMenu.tsx`, `components/layout/Footer.tsx`, `components/layout/HeaderClient.tsx` (`prefetch={false}`) | Niski: 649 kB i 36 zapytań mniej na każde wejście z laptopa. | 15 min |
| B6 | Zmniejszyć `app/icon.png` ze 103 kB do kilku kB (ikona karty nie potrzebuje dużego pliku). | `app/icon.png` | Niski. | 10 min |

### 5.2 Wymagające decyzji właściciela (zmieniają wygląd albo treść)

| Nr | Propozycja | Plik | Zysk | Koszt |
|---|---|---|---|---|
| D1 | **Pierwszy kadr strony głównej:** zmieścić w nim przycisk „Pokaż mi, gdzie tracę czas" i jeden konkret („od 1790 zł netto, wdrożenie od 1 do 10 dni"). Najprostsza droga: niższy blob (telefon 420 → około 260 px, laptop 75% → około 50% wysokości okna) i przycisk bezpośrednio pod H1, a wstęp pod przyciskiem. Blob zostaje, tylko mniejszy. | `components/sections/Hero.tsx:184,205-216,241-255` | Bardzo wysoki | 1-2 h + akceptacja makiety |
| D2 | **Kontakt zawsze pod ręką na telefonie:** pokazać „Umów diagnozę" także poniżej 640 px i dodać klikalny numer w pasku albo w menu mobilnym. | `components/layout/HeaderClient.tsx:126,228` | Wysoki | 30-60 min |
| D3 | **Maszyna pisania bez kasowania widocznego tekstu.** Trzy warianty, sygnatura zostaje w każdym: (a) pisanie startuje od pierwszej klatki samym CSS (opóźnienie litery = numer x 48 ms), bez czekania na skrypt, więc tekst nigdy nie pojawia się, żeby zniknąć; koniec pisania około 1,6 s po pierwszym obrazie zamiast 3,3-4,8 s; (b) zostaje jak jest, ale bez 700 ms zwłoki i szybciej (48 → około 28 ms na znak), koniec około 2,4 s; (c) animacja tylko przy pierwszej wizycie w sesji. Wariant (a) wymaga sprawdzenia, czy nie zmieni elementu LCP na laptopie. | `components/motion/WritingTrigger.tsx:38,122-125`, `app/globals.css:1708-1714` | Średni do wysokiego | (b) 10 min, (a) 1-2 h + pomiar |
| D4 | **Formularz tam, gdzie ląduje przycisk:** wstawić krok 1 formularza w sekcję „Zacznij od bezpłatnej diagnozy" na stronach usług, żeby kotwica `#diagnoza` trafiała w pytanie, a nie w kolejny przycisk. Alternatywa dla B3 albo jego uzupełnienie. | `components/uslugi/ServiceCTA.tsx:13-29`, `components/forms/DiagnozaForm.tsx` | Wysoki | 1 h |
| D5 | **Strony usług: cena jako wyróżniony kafel w pierwszym kadrze** i przycisk nad akapitem, nie pod nim. Kafel „od 1790 zł" już istnieje, tylko stoi na drugim ekranie. | `components/uslugi/ServiceHero.tsx:481-548` | Średni | 1 h |
| D6 | **Poradnik o kosztach:** jedna kwota startowa w tytule i opisie, ramka z odpowiedzią („od 1790 zł netto...") nad wstępem albo w pierwszym zdaniu wstępu. Zmiana tytułu rusza SEO, więc zgodnie z zasadą zamrożenia: po zmianie 3-4 tygodnie obserwacji. | `lib/poradniki/poradniki/ile-kosztuje-wdrozenie-ai-agenta-dla-firmy.ts:61,84,87` | Średni | 30 min |
| D7 | **Strona główna jest za długa** (33 / 47 ekranów, 16 sekcji). Do rozważenia po danych z B2: skrócenie albo powtórzenie przycisku kontaktu co kilka sekcji. | `app/page.tsx:97-130` | Średni, zależny od danych | decyzja po pomiarze |
| D8 | Przycisk czatu na telefonie zasłania tekst z ceną. Mniejszy albo pokazywany po pierwszym przewinięciu. | `components/agent/agent-console.css:67-74,798-799` | Niski | 20 min |
| D9 | Przypięta sekcja „Jak to działa" na laptopie: najpierw obejrzeć w prawdziwym Chrome, czy coś skacze. Jeśli nie, zostawić. | `components/motion/MotionOrchestrator.tsx:412` | Niski | 20 min sprawdzenia |

### 5.3 Proponowana kolejność

1. B1 + B2 (pomiar), bo bez nich nie da się ocenić żadnej kolejnej zmiany.
2. B3 (albo D4) i D2: skrócenie drogi do kontaktu.
3. D1: pierwszy kadr strony głównej, po akceptacji jednej makiety.
4. D3: wariant maszyny pisania do wyboru.
5. B4, B5, B6: porządki wydajnościowe, potem ponowny Lighthouse tą samą metodą (`node lh-run.js`).

## 6. Czego nie udało się sprawdzić i dlaczego

1. **Dlaczego konkretni ludzie wychodzą.** Brak nagrań sesji i głębokości przewijania w Umami. Ranking z punktu 4 to ocena, nie dowód. Naprawia to B2.
2. **Dane terenowe Core Web Vitals (prawdziwi użytkownicy).** Przy 143 odwiedzających na 30 dni Google nie publikuje danych CrUX dla tej domeny, a PageSpeed Insights 13.10 zwracał błąd limitu (429). Wszystkie liczby szybkości w raporcie to laboratorium.
3. **INP (szybkość reakcji na kliknięcie).** Wymaga prawdziwych interakcji użytkowników. W laboratorium mam tylko TBT.
4. **Prawdziwy telefon.** Telefon był emulowany w Chromium na komputerze (szerokość 390 px, dławienie 4G i procesora). Karta graficzna w trybie bez okna jest programowa, więc blob WebGL mógł rysować się inaczej niż na urządzeniu. Safari na iPhonie nie było testowane.
5. **Czy przesunięcia przy przewijaniu na laptopie widać gołym okiem.** Zmierzone tylko licznikiem Chrome w trybie bez okna. Do obejrzenia w zwykłym Chrome.
6. **Pusty kwadracik nad przyciskiem w sekcji „Zacznij od bezpłatnej diagnozy".** Widoczny na jednym zrzucie, przyczyna nieustalona.
7. **Dlaczego Lighthouse na telefonie bierze logo za element LCP.** Wyjaśnienie w punkcie 2 to hipoteza, nie sprawdzałem tego osobnym testem.
8. **Wysyłka formularza.** Celowo nie wysyłałem zgłoszenia (to byłby zapis do Make). Kroki 1-3 przeklikane, przycisk „Umów moją bezpłatną diagnozę" nietknięty.
9. **Laptop 13.10 i poradnik 13.10.** Wtedy ich nie mierzono, więc nie ma z czym porównać.
10. **Desktop Lighthouse to 1 przebieg**, nie mediana. Rozrzut na laptopie jest mały (92-95), ale to nadal pojedynczy pomiar.

## 7. Pliki z tego audytu

Folder: `C:\Users\Paweł Pieloch\CLAUDE CODE\SF AI WWW\.seo-przeglad\naprawa-2026-11-23\`

- `wydajnosc-i-pierwszy-ekran.md` ten raport
- `lh\` 20 raportów Lighthouse (`mobile-*.json`, `mobile-*-run2.json`, `mobile-*-run3.json`, `desktop-*.json`)
- `lh-run.js` skrypt pomiaru Lighthouse (Node). Uwaga: w `lh-run.log` przy każdym przebiegu stoi „BLAD", bo Lighthouse na Windows nie umiał skasować folderu tymczasowego po sobie (EPERM). Raporty zapisały się poprawnie.
- `pierwszy-ekran.js` + `pierwszy-ekran-D.json`, `-M.json`, `-T.json` stan ekranu po 1/3/6 s
- `interakcje.js` + `interakcje-D.json`, `-M.json` formularz, przycisk hero, menu mobilne, przewijanie
- `ekrany\` 67 zrzutów ekranu

Jak powtórzyć pomiar po zmianach (na tym komputerze, w terminalu, w tym folderze):
1. `node lh-run.js "-po"` (Lighthouse, około 4 minuty).
2. `playwright-cli open "about:blank#D"`, potem `playwright-cli --raw run-code --filename=pierwszy-ekran.js > pierwszy-ekran-D-po.json`. To samo z `#M` i `#T`.
3. `playwright-cli close`.
