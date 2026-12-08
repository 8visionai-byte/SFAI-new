/**
 * PORADNIK: Jak wybrać agencję AI (2026-12-08).
 *
 * PO CO: pytania o WYBÓR agencji AI nie mają u nas własnej strony, a wracają
 * w Search Console. GSC, 28 dni do 7.12.2026
 * (.seo-przeglad/monitor/2026-12-08-frazy.csv), 0 kliknięć:
 *  - „które agencje ai specjalizują się w automatyzacji procesów": 23 wyśw.
 *  - „agencja ai": 19 wyśw., poz. 20 (/uslugi/automatyzacje)
 *  - „która agencja ai dla małej firmy w polsce": 12 wyśw. (/uslugi)
 *  - „agencje ai specjalizujące się w automatyzacji": 9 wyśw.
 *  - „porównanie agencji ai specjalizujących się w automatyzacji": 6 wyśw.
 *  - „szukam agencji do wdrożenia agenta ai w firmie": 5 wyśw. (/uslugi/agenci-ai)
 * Te pytania łapią dziś strony ofert, które na nie nie odpowiadają. Na szczycie
 * Google.pl 8.12 przy „jak wybrać agencję ai" stoją poradniki, nie oferty.
 * Temat z planu poradników w raporcie .seo-przeglad/raporty/2026-11-23.md
 * (sekcja 5) i z grupy C raportu .seo-przeglad/monitor/2026-12-08-tygodniowy.md.
 *
 * UWAGA (naczynia połączone, kanibalizacja): fraza „agencja automatyzacji ai"
 * należy do /uslugi/automatyzacje (pozycja ok. 11-14, strona w ocenie do
 * 30.12.2026). Tego pliku ta strona nie dotyka. Frazy tej NIE MA tu w tytule,
 * H1 ani nagłówkach. Stoi wyłącznie jako etykieta linku do /uslugi/automatyzacje
 * w `powiazaneUslugi`. Etykieta jest prawdziwa: tamta strona ma sekcję
 * „Jak pracuje nasza agencja automatyzacji AI" i tytuł „Automatyzacja AI dla
 * firm od 1990 zł netto".
 *
 * ŹRÓDŁA FAKTÓW (zero nowych liczb, wszystko już stoi w serwisie):
 *  - konto u dostawcy modelu należy do klienta, zużycie płacone bezpośrednio,
 *    bez naszej marży: lib/uslugi/wdrozenie-ai.ts (sekcja o silniku),
 *    lib/uslugi/agenci-ai.ts, lib/uslugi/chatboty.ts
 *  - przejęcie infrastruktury = automat na kontach klienta i 0 zł abonamentu,
 *    albo opieka 99-599 zł netto miesięcznie; wybór po wdrożeniu:
 *    lib/uslugi/automatyzacje.ts (faq i sekcja rozliczeń)
 *  - utrzymanie voicebota 299-1500 zł netto miesięcznie, poprawki po
 *    przekazaniu 350 zł netto za godzinę: lib/uslugi/voiceboty.ts,
 *    lib/uslugi/chatboty.ts
 *  - dwie rundy testów i poprawek w cenie: lib/uslugi/automatyzacje.ts,
 *    lib/uslugi/wdrozenie-ai.ts (tabela etapów)
 *  - czas liczony od przekazania kompletu materiałów, nie od podpisania umowy:
 *    lib/uslugi/automatyzacje.ts, lib/uslugi/wdrozenie-ai.ts
 *  - start od jednego procesu, który boli najbardziej: lib/uslugi/wdrozenie-ai.ts
 *  - sytuacje, w których AI się nie opłaca (proces raz na kwartał, kilka pytań
 *    w tygodniu): lib/uslugi/wdrozenie-ai.ts, sekcja „Kiedy AI się nie opłaca"
 *  - umowa powierzenia przed startem, dane w Unii Europejskiej:
 *    lib/uslugi/chatboty.ts; voicebot mówi w pierwszym zdaniu, że jest
 *    systemem AI: lib/uslugi/podstrony/rodo-ai-act.ts
 *  - Sprint Diagnostyczny 1490 zł netto, 5 dni roboczych, raport PDF z mapą
 *    procesów, kwota odliczana od wdrożenia: lib/uslugi/audyt-ai.ts
 *  - AI Start 1990 zł netto, automatyzacja jednego procesu zwykle
 *    3000-10000 zł netto: lib/uslugi/automatyzacje.ts
 *  - chatbot od 1790 do 15000 zł netto: lib/uslugi/chatboty.ts
 *  - voicebot 2500 zł netto prosty, 5000-9000 zł netto z integracjami:
 *    lib/uslugi/voiceboty.ts
 *  - asystent AI dla prezesa 4999 zł netto: lib/uslugi/asystent-prezesa.ts
 *  - trzy pozycje kosztu (wdrożenie, utrzymanie, zużycie modelu):
 *    lib/uslugi/chatboty.ts
 *  - przycisk Zapytaj AI na stronie: components/agent/AgentConsole.tsx
 *  - co agent robi sam, a co zatwierdza człowiek: lib/uslugi/agenci-ai.ts
 *  - realizacje (etykieta = h1, opis = metaDescription): lib/realizacje
 * Świadomie POMINIĘTE: ceny, rankingi i nazwy innych agencji (nie znamy ich
 * i nie oceniamy nikogo z nazwy), statystyki rynku, nazwy modeli i dostawców.
 * Bezpłatna rozmowa opisana wyłącznie jako badanie potrzeb (decyzja Pawła).
 */
import type { Poradnik } from '../types';

export const jakWybracAgencjeAi: Poradnik = {
  slug: 'jak-wybrac-agencje-ai',
  tytul: 'Jak wybrać agencję AI? 10 pytań, ceny i czerwone flagi',

  lead:
    'Agencję AI wybierz po trzech rzeczach: działających wdrożeniach, które możesz przetestować, cenach podanych przed rozmową i jasnej odpowiedzi, do kogo należą konta i dane po odbiorze. Dobra agencja zaczyna od jednego procesu, daje testy i poprawki w cenie i mówi wprost, kiedy AI się nie opłaca. Poniżej 10 pytań do zadania przed podpisaniem umowy, 7 czerwonych flag i ceny, po których pracujemy my.',

  /* 43 znaki + sufiks marki z layoutu (" · SimpleFast.ai") = 58. */
  metaTitle: 'Jak wybrać agencję AI? 10 pytań przed umową',
  metaDescription:
    'Jak wybrać agencję AI: 10 pytań przed podpisaniem umowy, 7 czerwonych flag i ceny netto. Sprawdź, do kogo należą konta i co dzieje się po odbiorze.',

  data: '2026-12-08',
  dataAktualizacji: '2026-12-08',
  kategoria: 'Automatyzacja',
  tagi: [
    'jak wybrać agencję AI',
    'agencja AI',
    'agencja AI dla małej firmy',
    'wdrożenie AI w firmie',
  ],

  tresc: [
    {
      typ: 'naglowek',
      tekst: 'Czym zajmuje się agencja AI?',
    },
    {
      typ: 'akapit',
      tekst:
        'Agencja AI wdraża sztuczną inteligencję w konkretnych miejscach firmy. Buduje chatbota, który odpowiada klientom, voicebota, który odbiera telefon, automatyzację, która przenosi dane między systemami, albo agenta AI, który pracuje na mailach i plikach. Nie sprzedaje dostępu do modelu. Oddaje gotowe rozwiązanie, które działa na Twoich danych.',
    },
    {
      typ: 'akapit',
      tekst:
        'Agencje różnią się specjalizacją. Jedne skupiają się na automatyzacji procesów, inne na obsłudze klienta, jeszcze inne na szkoleniach. Zanim zaczniesz je porównywać, ustal, jaką robotę chcesz oddać AI. Od tego zależy, kogo szukasz.',
    },

    {
      typ: 'naglowek',
      tekst: 'Po czym poznać dobrą agencję AI? 10 pytań przed umową',
    },
    {
      typ: 'akapit',
      tekst:
        'Te pytania zadaj każdej agencji, zanim cokolwiek podpiszesz. Dobra agencja odpowiada na nie od ręki i konkretnie. Jeśli zamiast konkretów słyszysz ogólniki, szukaj dalej.',
    },
    {
      typ: 'tabela',
      naglowki: ['Pytanie do agencji', 'Dobra odpowiedź', 'Sygnał ostrzegawczy'],
      wiersze: [
        [
          '1. Czy mogę zobaczyć i przetestować działające wdrożenie?',
          'Tak: opisane realizacje oraz bot albo automat, który można sprawdzić przed rozmową',
          'Same prezentacje i obietnice, nic do sprawdzenia',
        ],
        [
          '2. Ile to kosztuje?',
          'Ceny albo widełki podane na stronie, zanim się odezwiesz',
          'Wycena dopiero po kilku spotkaniach, bez żadnych widełek',
        ],
        [
          '3. Do kogo należą konta i dane?',
          'Konto u dostawcy modelu jest Twoje, a za zużycie płacisz mu bezpośrednio',
          'Wszystko stoi na kontach agencji i nie da się tego przenieść',
        ],
        [
          '4. Co po odbiorze: abonament czy przekazanie?',
          'Masz wybór: przejmujesz infrastrukturę albo zostawiasz projekt pod opieką',
          'Jedyna opcja to bezterminowy abonament',
        ],
        [
          '5. Czy testy i poprawki są w cenie?',
          'Tak, z podaną liczbą rund',
          'Każda poprawka po oddaniu jest płatna osobno',
        ],
        [
          '6. Od kiedy liczy się termin?',
          'Od przekazania kompletu materiałów, z podaną liczbą dni roboczych',
          'Termin bez daty startu i bez liczby dni',
        ],
        [
          '7. Od czego zaczynamy?',
          'Od jednego procesu, który boli najbardziej',
          'Od dużego projektu na całą firmę naraz',
        ],
        [
          '8. Kiedy AI się u mnie nie opłaca?',
          'Konkretne sytuacje, w których lepiej nie wdrażać',
          'AI opłaca się zawsze i każdemu',
        ],
        [
          '9. Co z RODO i AI Act?',
          'Umowa powierzenia danych przed startem i jasna informacja, gdzie leżą dane',
          'Tym zajmiemy się po wdrożeniu',
        ],
        [
          '10. Kto pomoże, gdy coś przestanie działać?',
          'Ustalona opieka albo znana stawka za godzinę poprawek',
          'Brak odpowiedzi albo odsyłanie do dostawcy narzędzia',
        ],
      ],
      wKarcie: true,
      podpis:
        'Jak wybrać agencję AI: 10 pytań do zadania przed podpisaniem umowy, dobra odpowiedź i sygnał ostrzegawczy.',
    },
    {
      typ: 'akapit',
      tekst:
        'Żadne z tych pytań nie wymaga wiedzy technicznej. Chodzi o pieniądze, własność i odpowiedzialność, czyli o to samo, o co pytasz każdego wykonawcę.',
    },

    {
      typ: 'sekcja',
      naglowek: 'Jakie są czerwone flagi przy wyborze agencji AI?',
      akapity: [
        'Czerwona flaga to sygnał, że po podpisaniu umowy stracisz kontrolę nad kosztami albo nad tym, co zostało zbudowane. Jedna jeszcze niczego nie przesądza, ale warto o nią dopytać. Kilka naraz to powód, żeby poszukać innego wykonawcy.',
      ],
      punkty: [
        'Gwarancja wyniku, zanim ktokolwiek zobaczył Twoje procesy.',
        'Brak cen i widełek na stronie oraz w pierwszej rozmowie.',
        'Brak wdrożeń, które można zobaczyć albo przetestować.',
        'Umowa bez zapisu o tym, do kogo należą konta, dane i gotowe rozwiązanie.',
        'Abonament bez możliwości przejęcia infrastruktury.',
        'Start od dużego projektu zamiast od jednego procesu.',
        'Żadnej rozmowy o danych osobowych i umowie powierzenia.',
      ],
      wariant: 'quiet',
      chip: 'CZERWONE FLAGI',
    },

    {
      typ: 'naglowek',
      tekst: 'Agencja AI, freelancer czy własny zespół?',
    },
    {
      typ: 'akapit',
      tekst:
        'To zależy od tego, ile procesów chcesz oddać AI i kto w firmie będzie tego pilnował. Każda z trzech dróg ma sens w innej sytuacji.',
    },
    {
      typ: 'tabela',
      naglowki: ['Kto wdraża', 'Kiedy ma sens', 'O co dopytać'],
      wiersze: [
        [
          'Agencja AI',
          'Chcesz gotowego rozwiązania z testami, terminem i opieką po odbiorze',
          'Czy po odbiorze możesz przejąć infrastrukturę, czy zostaje tylko abonament',
        ],
        [
          'Freelancer',
          'Masz jeden prosty proces i osobę w firmie, która dopilnuje szczegółów',
          'Kto przejmie projekt, gdy ta osoba będzie niedostępna',
        ],
        [
          'Własny zespół',
          'AI jest rdzeniem Twojego produktu i potrzebujesz ludzi na stałe',
          'Czy masz czas na rekrutację, wdrożenie ludzi i stałe koszty zespołu',
        ],
      ],
      wKarcie: true,
      podpis:
        'Agencja AI, freelancer czy własny zespół: kiedy która droga ma sens i o co dopytać.',
    },
    {
      typ: 'akapit',
      tekst:
        'W małej firmie zwykle brakuje osoby, która zbuduje rozwiązanie, przetestuje je i będzie je utrzymywać. Wtedy liczy się wykonawca, który bierze na siebie całość: od zebrania materiałów po opiekę po odbiorze.',
    },

    {
      typ: 'naglowek',
      tekst: 'Ile kosztuje współpraca z agencją AI?',
    },
    {
      typ: 'akapit',
      tekst:
        'Cen innych firm nie podamy, bo ich nie znamy i nie będziemy ich zgadywać. Podajemy swoje, wszystkie netto, jako punkt odniesienia do porównań.',
    },
    {
      typ: 'tabela',
      naglowki: ['Etap albo usługa', 'Cena netto', 'Co dostajesz'],
      wiersze: [
        [
          'Bezpłatna rozmowa',
          '0 zł',
          'Około 30 minut. Badamy potrzeby: co dziś zabiera czas i co miałoby trafić do AI',
        ],
        [
          'Sprint Diagnostyczny (audyt AI)',
          '1490 zł netto',
          '5 dni roboczych i raport PDF z mapą procesów. Kwotę odliczamy od wdrożenia',
        ],
        [
          'AI Start',
          '1990 zł netto',
          'Jeden proces na próbę, działający na Twoich danych',
        ],
        [
          'Automatyzacja jednego procesu',
          'zwykle 3000-10000 zł netto',
          'Cena zależy od liczby integracji',
        ],
        [
          'Chatbot AI',
          'od 1790 zł netto',
          'Do 15000 zł netto przy wdrożeniu z integracjami',
        ],
        [
          'Voicebot',
          '2500 zł netto albo 5000-9000 zł netto',
          'Bot prosty albo bot z integracjami, płatne raz',
        ],
        [
          'Asystent AI dla prezesa',
          '4999 zł netto',
          'Prywatny asystent, który pisze maile, robi research i przygotowuje do rozmów',
        ],
        [
          'Opieka po wdrożeniu',
          '99-599 zł netto miesięcznie, przy voicebocie 299-1500 zł netto, albo 0 zł',
          '0 zł, gdy przejmujesz infrastrukturę. Poprawki rozliczamy wtedy po 350 zł netto za godzinę',
        ],
      ],
      wKarcie: true,
      podpis:
        'Ile kosztuje współpraca z agencją AI na przykładzie naszego cennika. Wszystkie kwoty netto.',
    },
    {
      typ: 'akapit',
      tekst:
        'Przy porównywaniu ofert patrz na trzy pozycje, a nie na jedną: cenę wdrożenia, miesięczne utrzymanie i koszt zużycia modelu. Niska cena startu z wysokim abonamentem może po roku wyjść drożej niż wyższa cena z przekazaniem infrastruktury.',
    },

    {
      typ: 'naglowek',
      tekst: 'Jak przygotować się do pierwszej rozmowy z agencją AI?',
    },
    {
      typ: 'akapit',
      tekst:
        'Im więcej wiesz o własnych procesach, tym trudniej sprzedać Ci coś, czego nie potrzebujesz. Przed rozmową przygotuj pięć rzeczy.',
    },
    {
      typ: 'lista',
      punkty: [
        'Wypisz dwa albo trzy procesy, które zabierają najwięcej czasu Tobie i zespołowi.',
        'Zapisz, ile razy w tygodniu każdy z nich wraca i ile trwa.',
        'Zbierz materiały, z których AI miałoby korzystać: cennik, najczęstsze pytania klientów, zasady firmy.',
        'Spisz systemy, na których pracujesz: pocztę, kalendarz, arkusze, CRM, system do faktur.',
        'Wyznacz osobę, która będzie zatwierdzać efekty i odpowiadać na pytania w trakcie budowy.',
      ],
    },

    {
      typ: 'sekcja',
      naglowek: 'Jak my odpowiadamy na te 10 pytań?',
      akapity: [
        'Jesteśmy agencją AI, więc ta lista dotyczy też nas. Poniżej nasze odpowiedzi w tej samej kolejności. Każdą możesz sprawdzić na stronach usług, zanim się odezwiesz.',
      ],
      punkty: [
        'Wdrożenia: realizacje opisujemy na stronie, a z naszym chatbotem porozmawiasz od razu, pod przyciskiem Zapytaj AI.',
        'Ceny: stoją na stronach usług, wszystkie netto. Najważniejsze masz w tabeli wyżej.',
        'Konta i dane: konto u dostawcy modelu należy do Ciebie. Za zużycie płacisz mu bezpośrednio, bez naszej marży.',
        'Po odbiorze: przejmujesz infrastrukturę i płacisz 0 zł abonamentu albo zostawiasz projekt u nas pod opieką. Decydujesz po wdrożeniu, nie na starcie.',
        'Testy: dwie rundy testów i poprawek są w cenie wdrożenia.',
        'Termin: podajemy go w dniach roboczych i liczymy od przekazania kompletu materiałów, nie od podpisania umowy.',
        'Start: zaczynamy od jednego procesu, który boli najbardziej. Kolejny dokładamy, gdy pierwszy działa.',
        'Kiedy nie: mówimy to, zanim cokolwiek zamówisz. AI się nie opłaca na przykład wtedy, gdy proces zdarza się raz na kwartał albo pytań jest kilka w tygodniu.',
        'RODO i AI Act: umowę powierzenia danych podpisujemy przed startem. Przy chatbocie i voicebocie dane zostają w Unii Europejskiej, a voicebot w pierwszym zdaniu mówi rozmówcy, że jest systemem AI.',
        'Opieka: 99-599 zł netto miesięcznie, przy voicebocie 299-1500 zł netto. Po przekazaniu infrastruktury abonamentu nie ma, a poprawki rozliczamy po 350 zł netto za godzinę.',
      ],
      wariant: 'quiet',
      chip: 'UCZCIWIE',
    },

    {
      typ: 'naglowek',
      tekst: 'Która agencja AI sprawdzi się w małej firmie?',
    },
    {
      typ: 'akapit',
      tekst:
        'Mała firma potrzebuje agencji, która zaczyna od jednego procesu, podaje cenę z góry i nie wymaga działu IT po Twojej stronie. Ważniejsze od wielkości agencji jest to, czy pokaże wdrożenie podobne do Twojego i czy po odbiorze zostawia Ci wybór: przejęcie infrastruktury albo opiekę.',
    },
    {
      typ: 'akapit',
      tekst:
        'Jeśli szukasz agencji AI, która specjalizuje się w automatyzacji procesów, zapytaj dodatkowo, z jakimi systemami łączyła już automaty: pocztą, arkuszami, CRM, systemem do faktur. Jeśli szukasz agencji do wdrożenia agenta AI w firmie, zapytaj, co agent robi sam, a co zatwierdza człowiek.',
    },

    {
      typ: 'naglowek',
      tekst: 'Jak zacząć współpracę z agencją AI bez dużego ryzyka?',
    },
    {
      typ: 'akapit',
      tekst:
        'Zacznij od małego, odwracalnego kroku. U nas są dwa. Sprint Diagnostyczny za 1490 zł netto, gdy chcesz mieć plan na papierze przed decyzją. AI Start za 1990 zł netto, gdy chcesz zobaczyć jeden proces działający na Twoich danych. Kolejny proces dokładasz dopiero wtedy, gdy pierwszy się sprawdza.',
    },
    {
      typ: 'akapit',
      tekst:
        'Kroki całego wdrożenia opisaliśmy w osobnym poradniku o tym, jak wdrożyć AI w firmie. Link znajdziesz niżej.',
    },
  ],

  faq: [
    {
      pytanie: 'Jak wybrać agencję AI?',
      odpowiedz:
        'Sprawdź trzy rzeczy: działające wdrożenia, które możesz przetestować, ceny podane przed rozmową oraz to, do kogo należą konta i dane po odbiorze. Dopytaj też o testy i poprawki w cenie, o termin liczony od konkretnego dnia i o to, czy agencja zaczyna od jednego procesu.',
    },
    {
      pytanie: 'Ile kosztuje wdrożenie AI przez agencję?',
      odpowiedz:
        'U nas chatbot AI kosztuje od 1790 zł netto, voicebot prosty 2500 zł netto, a automatyzacja jednego procesu zwykle 3000-10000 zł netto. Jeden proces na próbę w pakiecie AI Start to 1990 zł netto. Cen innych agencji nie podajemy, bo ich nie znamy.',
    },
    {
      pytanie: 'Która agencja AI jest dobra dla małej firmy?',
      odpowiedz:
        'Taka, która zaczyna od jednego procesu, podaje cenę z góry i nie wymaga działu IT po Twojej stronie. Po odbiorze powinna zostawić Ci wybór: przejęcie infrastruktury bez abonamentu albo opiekę za stałą miesięczną opłatę.',
    },
    {
      pytanie: 'Które agencje AI specjalizują się w automatyzacji procesów?',
      odpowiedz:
        'Nie prowadzimy rankingu agencji i nie oceniamy innych firm. My zajmujemy się automatyzacją procesów, chatbotami, voicebotami i agentami AI. Każdą agencję zapytaj, z jakimi systemami łączyła już automaty i czy pokaże wdrożenie podobne do Twojego.',
    },
    {
      pytanie: 'Czy współpraca z agencją AI oznacza abonament?',
      odpowiedz:
        'Nie musi. U nas po wdrożeniu wybierasz jeden z dwóch modeli. Przejmujesz infrastrukturę i płacisz 0 zł abonamentu, a poprawki rozliczamy po 350 zł netto za godzinę. Albo zostawiasz projekt u nas pod opieką za 99-599 zł netto miesięcznie.',
    },
    {
      pytanie: 'Od czego zacząć współpracę z agencją AI?',
      odpowiedz:
        'Od bezpłatnej rozmowy, która trwa około 30 minut. Badamy na niej potrzeby: co dziś zabiera czas Tobie i zespołowi. Gdy chcesz planu na papierze, robimy Sprint Diagnostyczny: 5 dni roboczych, 1490 zł netto, kwota odliczana od wdrożenia.',
    },
  ],

  queries: [
    'jak wybrać agencję ai',
    'agencja ai',
    'która agencja ai dla małej firmy',
    'które agencje ai specjalizują się w automatyzacji procesów',
    'porównanie agencji ai',
    'szukam agencji do wdrożenia agenta ai w firmie',
  ],

  powiazaneUslugi: [
    {
      etykieta: 'Agencja automatyzacji AI: automatyzacja procesów w firmie od 1990 zł netto',
      href: '/uslugi/automatyzacje',
      opis: 'Jak pracujemy, ile kosztuje jeden proces i jakie są dwa modele rozliczenia.',
    },
    {
      etykieta: 'Agenci AI dla firm na czacie, w telefonie i w procesach',
      href: '/uslugi/agenci-ai',
      opis: 'Co robi każdy rodzaj agenta AI i od czego zacząć.',
    },
    {
      etykieta: 'Wdrożenie AI w firmie: etapy, ceny i terminy',
      href: '/uslugi/wdrozenie-ai',
      opis: 'Wszystkie etapy wdrożenia z ceną i czasem każdego z nich.',
    },
    {
      etykieta: 'Audyt AI firmy: mapa oszczędności czasu',
      href: '/uslugi/audyt-ai',
      opis: 'Sprint Diagnostyczny: 5 dni roboczych, 1490 zł netto, raport PDF z mapą procesów.',
    },
    {
      etykieta: 'Opieka AI: utrzymanie i rozwój automatyzacji',
      href: '/uslugi/opieka-ai',
      opis: 'Co obejmuje stała opieka nad agentami i automatyzacjami po wdrożeniu.',
    },
    {
      etykieta: 'Chatbot AI dla firm, który odpowiada klientom 24/7',
      href: '/uslugi/chatboty',
      opis: 'Wdrożenie od 1790 zł netto, od 1 do 10 dni roboczych.',
    },
  ],

  powiazanePoradniki: [
    {
      etykieta: 'Jak wdrożyć AI w firmie krok po kroku?',
      href: '/poradniki/jak-wdrozyc-ai-w-firmie',
      opis: 'Siedem kroków od wyboru procesu po testy i odbiór.',
    },
    {
      etykieta: 'Ile kosztuje automatyzacja AI w firmie',
      href: '/poradniki/ile-kosztuje-automatyzacja-ai-w-firmie',
      opis: 'Realne widełki wdrożeń automatyzacji i to, od czego zależy cena.',
    },
    {
      etykieta: 'Jak stworzyć agenta AI w firmie? 6 kroków',
      href: '/poradniki/jak-stworzyc-agenta-ai',
      opis: 'Kolejne kroki budowy agenta AI dla firmy.',
    },
    {
      etykieta: 'n8n czy Make? Co wybrać do automatyzacji w firmie',
      href: '/poradniki/n8n-czy-make',
      opis: 'Porównanie dwóch narzędzi do automatyzacji i wskazówki, które wybrać.',
    },
  ],

  powiazaneRealizacje: [
    {
      etykieta: 'Auto-email dla biura obsługi klienta',
      href: '/realizacje/auto-email-bok',
      opis: 'System AI dla biura obsługi klienta Instytutu Kryptografii: około 85% draftów idzie od razu albo po drobnej poprawce, gotowe do jednego kliknięcia. Case study.',
    },
    {
      etykieta: 'Błyskawiczny generator leadów',
      href: '/realizacje/lead-generator',
      opis: 'Automat do pozyskiwania leadów: 1000 rekordów potencjalnych klientów w 40 minut zamiast 2 tygodni ręcznej pracy. Case study, gotowa lista dla sprzedaży.',
    },
    {
      etykieta: 'Firmowi Agenci AI 24/7',
      href: '/realizacje/agenci-ai-24-7',
      opis: 'Agenci AI na firmowej stronie: znają strukturę firmy i odpowiadają nowym leadom całą dobę, bez nadzoru. Case study: żaden lead nie zostaje bez odpowiedzi.',
    },
  ],
};
