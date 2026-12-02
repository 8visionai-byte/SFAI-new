/**
 * PORADNIK: Audyt AI w firmie: co to jest, co obejmuje i ile kosztuje (2026-12-02).
 *
 * PO CO: strona usługi /uslugi/audyt-ai SPADA. GSC tydzień po tygodniu
 * (20.10 - 30.11.2026): wyświetlenia 11/16/27/16/5/5, fraza „audyt ai"
 * pozycja 20,1 -> 22,9, frazy „ai audyt" i „audyt ai dla firm" zniknęły.
 * W prawdziwym Google.pl 1.12.2026 nie ma nas na 1. stronie na „audyt ai".
 * Analiza szczytu (.seo-przeglad/konkurencja-2026-12-01/strony-konkurencji.md):
 * oba sprawdzone wyniki to poradniki definicyjne („czym jest, co obejmuje,
 * dla kogo"), a my wystawiamy stronę sprzedającą Sprint Diagnostyczny.
 *
 * PODZIAŁ RÓL:
 *  - /uslugi/audyt-ai: oferta Sprintu Diagnostycznego
 *  - ten poradnik: definicja, zakres, przebieg, kiedy warto, a kiedy nie
 * Strony usługi nie zmieniamy w treści, dostaje tylko link do poradnika.
 *
 * ŹRÓDŁA FAKTÓW (zero nowych liczb, wszystko już stoi w serwisie):
 *  - definicja, dwa rodzaje audytu, cztery części Action Planu, trzy kroki,
 *    1490 zł netto i 5 dni roboczych od kompletu materiałów, odliczenie od
 *    wdrożenia, „plan jest Twój", mała firma, błędy bez audytu, modele
 *    rozliczenia po wdrożeniu: lib/uslugi/audyt-ai.ts
 *  - bezpłatna rozmowa około 30 minut, AI Start 1990 zł netto, „kiedy AI się
 *    nie opłaca": lib/uslugi/wdrozenie-ai.ts
 *  - test gotowości (osiem pytań, trzy rekomendacje) i kalkulator: powiazane
 *    w lib/uslugi/audyt-ai.ts
 * Bezpłatna rozmowa opisana wyłącznie jako badanie potrzeb (decyzja Pawła):
 * bez raportu i bez pomiaru. Raport daje dopiero płatny Sprint.
 */
import type { Poradnik } from '../types';

export const audytAiCoToJest: Poradnik = {
  slug: 'audyt-ai-co-to-jest',
  tytul: 'Audyt AI w firmie: co to jest, co obejmuje i ile kosztuje?',

  lead:
    'Audyt AI to analiza procesów w firmie, która pokazuje, gdzie sztuczna inteligencja i automatyzacja oszczędzą czas, a gdzie się nie opłacą. Kończy się planem: co wdrożyć, w jakiej kolejności i czego nie ruszać. U nas audyt AI nazywa się Sprint Diagnostyczny, trwa 5 dni roboczych, kosztuje 1490 zł netto i kończy się raportem PDF z mapą procesów.',

  /* 43 znaki + sufiks marki z layoutu (" · SimpleFast.ai") = 59. */
  metaTitle: 'Audyt AI w firmie: co to jest i co obejmuje',
  metaDescription:
    'Audyt AI to analiza procesów, która pokazuje, gdzie AI oszczędzi czas, a gdzie się nie opłaci. Co obejmuje, jak przebiega, ile trwa i ile kosztuje.',

  data: '2026-12-02',
  dataAktualizacji: '2026-12-02',
  kategoria: 'Automatyzacja',
  tagi: ['audyt AI', 'audyt AI w firmie', 'mapa procesów', 'Sprint Diagnostyczny'],

  tresc: [
    {
      typ: 'naglowek',
      tekst: 'Co to jest audyt AI?',
    },
    {
      typ: 'akapit',
      tekst:
        'Audyt AI to przegląd tego, na czym w firmie naprawdę schodzi czas: maile, oferty, faktury, umawianie, raporty, obsługa pytań. Nie zaczyna się od narzędzi, tylko od codziennej roboty. Jego wynikiem jest lista procesów ułożona według tego, ile da ich automatyzacja i jak trudno ją wdrożyć.',
    },
    {
      typ: 'akapit',
      tekst:
        'Dobry audyt odpowiada na trzy pytania: co oddać AI najpierw, co dopiero później i czego nie ruszać wcale, bo to przepalanie pieniędzy.',
    },

    {
      typ: 'sekcja',
      naglowek: 'Audyt procesów a audyt widoczności w AI: czym się różnią?',
      akapity: [
        'Pod hasłem audyt AI kryją się zwykle dwie różne usługi. Audyt procesów sprawdza, którą robotę w firmie warto oddać AI i automatyzacji. O nim jest ten poradnik.',
        'Audyt widoczności w AI sprawdza coś innego: czy ChatGPT i inne czaty polecają Twoją firmę, gdy ktoś pyta o usługę taką jak Twoja. Jeśli chcesz odzyskać czas zespołu, potrzebujesz pierwszego. Jeśli chcesz, żeby klienci trafiali do Ciebie przez czaty AI, drugiego.',
      ],
      wariant: 'quiet',
      chip: 'DWA RODZAJE',
    },

    {
      typ: 'naglowek',
      tekst: 'Co obejmuje audyt AI?',
    },
    {
      typ: 'akapit',
      tekst:
        'W naszym Sprincie Diagnostycznym wynik ma cztery części. Razem tworzą Action Plan, czyli raport PDF z mapą procesów.',
    },
    {
      typ: 'kroki',
      wariant: 'plytka',
      kroki: [
        {
          tytul: 'Ocena każdego procesu',
          opis: 'Każdy proces oceniamy po dwóch rzeczach: ile czasu zjada i ile realnie odda jego automatyzacja, oraz jak trudno ją wdrożyć.',
        },
        {
          tytul: 'Kolejność wdrożeń',
          opis: 'Procesy są ułożone od najlepszego zwrotu do najgorszego. To, co da dużo małym kosztem, ląduje na górze listy.',
        },
        {
          tytul: 'Lista rzeczy, których nie ruszać',
          opis: 'Procesy zbyt rzadkie, żeby się opłacały, i miejsca, w których taniej zrobić coś samemu. Ta lista jest tak samo ważna jak lista wdrożeń.',
        },
        {
          tytul: 'Konkretne kroki',
          opis: 'Co robimy najpierw, a co dopiero po pierwszym zwrocie. Każdy krok ma opisany cel, więc plan da się zrealizować bez zgadywania.',
        },
      ],
    },

    {
      typ: 'naglowek',
      tekst: 'Jak przebiega audyt AI krok po kroku?',
    },
    {
      typ: 'kroki',
      wariant: 'os',
      kroki: [
        {
          tytul: 'Rozmowa i zebranie procesów',
          opis: 'Pytamy, jak działa firma i na czym schodzi czas. Spisujemy procesy, które się powtarzają. Prowadzimy Cię pytaniami.',
        },
        {
          tytul: 'Analiza i priorytety',
          opis: 'Każdy proces dostaje ocenę: ile zżera czasu, jaki da zysk z automatyzacji i jak trudno to wdrożyć.',
        },
        {
          tytul: 'Action Plan',
          opis: 'Po 5 dniach roboczych dostajesz raport PDF z mapą procesów: co wdrożyć, w jakiej kolejności i co odpuścić.',
        },
      ],
    },
    {
      typ: 'akapit',
      tekst:
        'Pięć dni roboczych liczymy od przekazania kompletu materiałów, czyli opisów procesów i dostępów, a nie od podpisania umowy.',
    },

    {
      typ: 'naglowek',
      tekst: 'Kiedy audyt AI ma sens, a kiedy wystarczy rozmowa?',
    },
    {
      typ: 'akapit',
      tekst:
        'Audyt jest dla firm, które wiedzą, że tracą czas, ale nie wiedzą, od czego zacząć, albo mają kilka procesów i ograniczony budżet. Jeśli już wiesz, który proces chcesz oddać AI, audytu nie potrzebujesz. Wtedy lepiej wziąć jeden proces na próbę.',
    },
    {
      typ: 'tabela',
      naglowki: ['Co porównujesz', 'Bezpłatna rozmowa', 'Audyt AI (Sprint Diagnostyczny)', 'AI Start'],
      wiersze: [
        [
          'Dla kogo',
          'Chcesz ustalić, czy AI w ogóle jest dla Ciebie',
          'Nie wiesz, od którego procesu zacząć',
          'Wiesz, który proces chcesz oddać AI',
        ],
        ['Czas', 'około 30 minut', '5 dni roboczych', 'liczony w dniach, termin przed startem'],
        ['Cena', '0 zł', '1490 zł netto, odliczane od wdrożenia', '1990 zł netto'],
        [
          'Co dostajesz',
          'Zbadanie potrzeb i wybór pierwszego kroku',
          'Raport PDF z mapą procesów, czyli Action Plan',
          'Działającą automatyzację jednego procesu na Twoich danych',
        ],
      ],
      wKarcie: true,
      podpis:
        'Bezpłatna rozmowa, audyt AI i AI Start: trzy różne punkty startu. Kwoty netto, stan na grudzień 2026.',
    },

    {
      typ: 'sekcja',
      naglowek: 'Czy audyt AI ma sens w małej firmie?',
      akapity: [
        'Ma, często nawet większy niż w dużej. Przy małym zespole każda nietrafiona decyzja boli mocniej, a każda godzina zdjęta z powtarzalnej roboty jest godziną wyjętą z Twojego dnia.',
        'Audyt pokazuje, gdzie zacząć przy małym budżecie, żeby jeden dobrze dobrany proces dał zwrot już na starcie. A jeśli z mapy wyjdzie, że na tym etapie nic się nie opłaca, to też jest odpowiedź, którą lepiej mieć przed wydatkiem niż po nim.',
      ],
      wariant: 'quiet',
      chip: 'MAŁA FIRMA',
    },

    {
      typ: 'sekcja',
      naglowek: 'Jakich błędów pozwala uniknąć audyt AI?',
      akapity: [
        'Bez mapy procesów firma wdraża AI na ślepo. Najczęściej kończy się to jednym z trzech scenariuszy:',
      ],
      punkty: [
        'Narzędzie kupione, bo było modne. Po miesiącu nikt go nie używa, a opłata dalej leci.',
        'Automatyzacja nie tego procesu. Zautomatyzowane zostaje coś, co zdarza się raz na kwartał, a codzienna robota dalej idzie ręcznie.',
        'Decyzja pod presją reklamy albo mody, a nie na podstawie własnych procesów.',
      ],
      wariant: 'edge',
      chip: 'BEZ MAPY',
    },

    {
      typ: 'naglowek',
      tekst: 'Ile kosztuje audyt AI?',
    },
    {
      typ: 'akapit',
      tekst:
        'Nasz audyt AI, czyli Sprint Diagnostyczny, kosztuje 1490 zł netto. To płatność jednorazowa. Jeśli potem wdrażasz z nami, całą kwotę odliczamy od kosztu wdrożenia, więc w praktyce audyt nic Cię wtedy nie kosztuje.',
    },
    {
      typ: 'akapit',
      tekst:
        'Jeśli nie wdrażasz, zostaje Ci gotowy Action Plan. Możesz go zrealizować sam, z nami albo z kimkolwiek zechcesz.',
    },

    {
      typ: 'sekcja',
      naglowek: 'Czy po audycie trzeba wdrażać u tej samej firmy?',
      akapity: [
        'Nie powinno się tego wymagać i u nas tak nie jest. Plan jest Twój. Jeśli z audytu wyjdzie, że coś jest przepalaniem pieniędzy albo najtaniej zrobisz to samemu, mówimy to wprost.',
      ],
      wariant: 'quiet',
      chip: 'ZASADA',
    },

    {
      typ: 'naglowek',
      tekst: 'Jak sprawdzić gotowość firmy na AI przed audytem?',
    },
    {
      typ: 'akapit',
      tekst:
        'Zanim zamówisz audyt, możesz zrobić dwie rzeczy samodzielnie i bez opłat. Test gotowości firmy na AI to osiem pytań o procesy, dane i ludzi, a na koniec poziom gotowości i trzy rekomendacje. Kalkulator oszczędności zamienia godziny tracone na powtarzalnej robocie na kwotę roczną. Oba narzędzia znajdziesz niżej.',
    },
  ],

  faq: [
    {
      pytanie: 'Co to jest audyt AI?',
      odpowiedz:
        'Audyt AI to analiza procesów w firmie, która pokazuje, gdzie AI i automatyzacja oszczędzą czas, a gdzie się nie opłacą. Kończy się planem: co wdrożyć, w jakiej kolejności i czego nie ruszać.',
    },
    {
      pytanie: 'Ile kosztuje audyt AI?',
      odpowiedz:
        'Nasz audyt AI, czyli Sprint Diagnostyczny, kosztuje 1490 zł netto i jest płatnością jednorazową. Jeśli potem wdrażasz z nami, całą kwotę odliczamy od kosztu wdrożenia.',
    },
    {
      pytanie: 'Ile trwa audyt AI?',
      odpowiedz:
        'Pięć dni roboczych. Czas liczymy od przekazania kompletu materiałów, czyli opisów procesów i dostępów, a nie od podpisania umowy.',
    },
    {
      pytanie: 'Co dostaję po audycie AI?',
      odpowiedz:
        'Action Plan, czyli raport PDF z mapą procesów. Jest w nim lista procesów oceniona pod kątem zysku z automatyzacji, ułożona od największego zwrotu do najmniejszego, oraz lista rzeczy, których nie warto ruszać.',
    },
    {
      pytanie: 'Czy po audycie muszę wdrażać u Was?',
      odpowiedz:
        'Nie. Action Plan jest Twój i możesz go zrealizować sam albo z kimkolwiek zechcesz. Jeśli zdecydujesz się wdrażać z nami, 1490 zł netto odliczamy od kosztu wdrożenia.',
    },
    {
      pytanie: 'Czym audyt AI różni się od bezpłatnej rozmowy?',
      odpowiedz:
        'Bezpłatna rozmowa trwa około 30 minut i służy zbadaniu potrzeb. Audyt AI trwa 5 dni roboczych, kosztuje 1490 zł netto i kończy się raportem PDF z mapą procesów.',
    },
  ],

  queries: [
    'audyt ai',
    'audyt ai co to jest',
    'audyt ai w firmie',
    'audyt ai dla firm',
    'co obejmuje audyt ai',
    'ile kosztuje audyt ai',
  ],

  powiazaneUslugi: [
    {
      etykieta: 'Audyt AI firmy: mapa oszczędności czasu',
      href: '/uslugi/audyt-ai',
      opis: 'Sprint Diagnostyczny: 5 dni roboczych, 1490 zł netto, raport PDF z mapą procesów.',
    },
    {
      etykieta: 'Wdrożenie AI w firmie: etapy, ceny i terminy',
      href: '/uslugi/wdrozenie-ai',
      opis: 'Wszystkie etapy wdrożenia z ceną i czasem każdego z nich.',
    },
    {
      etykieta: 'Automatyzacja procesów w firmie z AI',
      href: '/uslugi/automatyzacje',
      opis: 'Dane przechodzą między systemami bez przepisywania.',
    },
    {
      etykieta: 'Audyt widoczności w AI: sprawdzamy, czy ChatGPT poleca Twoją firmę',
      href: '/uslugi/optymalizacja/audyt-widocznosci-w-ai',
      opis: 'Inna usługa niż audyt procesów: sprawdzamy, czy ChatGPT wymienia Twoją firmę w odpowiedzi.',
    },
  ],

  powiazaneNarzedzia: [
    {
      etykieta: 'Test gotowości firmy na AI',
      href: '/narzedzia#test-gotowosci-ai',
      opis: 'Osiem pytań o procesy, dane i ludzi. Na koniec poziom gotowości i trzy rekomendacje.',
    },
    {
      etykieta: 'Kalkulator oszczędności z automatyzacji',
      href: '/narzedzia#kalkulator-oszczednosci',
      opis: 'Wpisujesz godziny tracone na powtarzalnej robocie, a kalkulator pokazuje kwotę roczną.',
    },
  ],

  powiazanePoradniki: [
    {
      etykieta: 'Jak wdrożyć AI w firmie krok po kroku?',
      href: '/poradniki/jak-wdrozyc-ai-w-firmie',
      opis: 'Siedem kroków od wyboru procesu po testy i odbiór.',
    },
    {
      etykieta: 'Ile czasu trwa wdrożenie agenta AI w firmie?',
      href: '/poradniki/ile-trwa-wdrozenie-ai',
      opis: 'Czasy budowy każdego rodzaju agenta i to, od kiedy liczy się termin.',
    },
    {
      etykieta: 'Ile kosztuje automatyzacja AI w firmie',
      href: '/poradniki/ile-kosztuje-automatyzacja-ai-w-firmie',
      opis: 'Realne widełki wdrożeń automatyzacji i to, od czego zależy cena.',
    },
  ],
};
