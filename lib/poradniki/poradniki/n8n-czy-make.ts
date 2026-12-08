/**
 * PORADNIK: n8n czy Make? Co wybrać do automatyzacji w firmie (2026-12-08).
 *
 * PO CO: fraza n8n czy make i warianty (make vs n8n, n8n vs make, make czy n8n).
 * W GSC nie mamy tych zapytań, bo nie mieliśmy strony na ten temat. W Trends
 * hasło n8n stoi na poziomie hasła agent ai (.seo-przeglad/raporty/2026-11-23.md,
 * sekcja 5: temat n8n i Make). Szczyt Google.pl 8.12.2026 to wyłącznie artykuły
 * porównawcze: agenciai.pl, agisona.pl, dokodu.it, zoye.io, smartideas.pl,
 * vernex.pl i wątek na Reddit. Blok Więcej pytań: Czy make jest darmowy?
 * Ile kosztuje make? Co to jest make? (wszystkie trzy mają tu odpowiedź).
 * Kąt: wybór dla właściciela firmy, nie test dla programisty.
 *
 * UWAGA (naczynia połączone, kanibalizacja): /uslugi/automatyzacje jest
 * zamrożona do 30.12 (ocena tytułu) i trzyma frazy automatyzacja ai dla firm,
 * automatyzacja procesów ai, agencja automatyzacji ai. Żadnej z nich nie ma
 * tu w tytule, H1 ani nagłówkach. Poradnik do niej linkuje i tego pliku nie
 * dotyka.
 * Wpis lib/blog/posts/automatyzacja-procesow-ai-od-czego-zaczac.ts ma notatkę:
 * kryteria wyboru Make.com albo n8n to INPUT PAWŁA, którego jeszcze nie ma.
 * Dlatego sekcje Kiedy wybrać Make i Kiedy wybrać n8n opisują OGÓLNE kryteria
 * wynikające z oficjalnych cech narzędzi (chmura albo własny serwer, kredyty
 * albo uruchomienia), a nie naszą wewnętrzną regułę. Nigdzie nie stoi, że
 * my zawsze wybieramy jedno z nich w danym przypadku.
 *
 * ŹRÓDŁA FAKTÓW Z NASZEGO SERWISU (zero nowych liczb):
 *  - budujemy na Make.com albo n8n, łączymy pocztę, arkusze, CRM, faktury,
 *    kalendarz, komunikatory: lib/uslugi/automatyzacje.ts (lead, blok
 *    rozwiazanie), lib/uslugi/wdrozenie-ai.ts, wpis bloga wyżej
 *  - AI Start 1990 zł netto za jeden proces na próbę, pełne wdrożenie jednego
 *    procesu 3000-10000 zł netto zależnie od liczby integracji, dwie rundy
 *    poprawek w cenie, Sprint Diagnostyczny 1490 zł netto odliczany od
 *    wdrożenia: lib/uslugi/automatyzacje.ts (sekcja ceny i FAQ)
 *  - dwa modele po wdrożeniu: przejęcie infrastruktury (automat pracuje na
 *    Twoich kontach, abonament 0 zł) albo opieka 99-599 zł netto miesięcznie,
 *    model wybierasz po wdrożeniu: lib/uslugi/automatyzacje.ts (FAQ)
 *  - dane zostają w Unii Europejskiej, umowa powierzenia: automatyzacje.ts (FAQ)
 *  - dostawcę modelu wybierasz Ty, za zużycie płacisz mu bezpośrednio, bez
 *    naszej marży: lib/uslugi/agenci-ai.ts. Nazw dostawców modeli w treści
 *    celowo nie ma (zasada zlecenia: żadnego dostawcy modelu nie wskazujemy
 *    tu jako naszego).
 *  - automat bez opieki prędzej czy później przestanie działać:
 *    lib/poradniki/poradniki/ile-kosztuje-automatyzacja-ai-w-firmie.ts (FAQ)
 * Bezpłatna rozmowa opisana wyłącznie jako badanie potrzeb (decyzja Pawła).
 *
 * ŹRÓDŁA FAKTÓW ZEWNĘTRZNYCH (oficjalne strony, odczyt 2026-12-08):
 *  - https://n8n.io/pricing/ : chmura, przy płatności rocznej Starter 20 EUR
 *    miesięcznie i 2,5 tys. uruchomień, Pro 50 EUR i 10 tys. uruchomień,
 *    Business 667 EUR i 40 tys. (tylko własny serwer), Enterprise wycena;
 *    bezpłatny okres próbny; uruchomienie = jeden przebieg całego przepływu
 *    bez względu na liczbę kroków; plan Starter zawiera agentów i węzły AI;
 *    Community Edition na własny serwer
 *  - https://docs.n8n.io/choose-how-to-use-n8n.md : chmura albo własny serwer;
 *    własny serwer wymaga instalacji i wiedzy technicznej, utrzymanie po
 *    stronie użytkownika; wersja Community bezpłatna, prawie pełny zestaw funkcji
 *  - https://docs.n8n.io/n8n-community-license/community-license.md :
 *    Sustainable Use License (model fair-code), użycie do wewnętrznych celów
 *    firmy, n8n nie nazywa się open source, udostępnianie klientom wymaga
 *    osobnej umowy
 *  - https://docs.n8n.io/privacy-and-security/privacy.md : przy własnym
 *    serwerze n8n nie jest ani administratorem, ani podmiotem przetwarzającym,
 *    dane z przepływów zostają na infrastrukturze użytkownika
 *  - https://n8n.io/ : ponad 500 natywnych integracji, dowolne API przez HTTP,
 *    budowanie wizualne z możliwością dopisania kodu, dowolny model AI
 *  - https://www.make.com/llms.txt : platforma wizualna bez pisania kodu,
 *    przepływ to scenariusz, ponad 3500 gotowych aplikacji albo dowolna usługa
 *    z API, agenci AI
 *  - https://help.make.com/credits.md i /operations.md : kredyt to jednostka
 *    rozliczeniowa, 1 operacja = 1 kredyt (aplikacje bez AI), operacja = jedno
 *    uruchomienie modułu (moduł wysyła 5 maili = 5 operacji), cena kredytu
 *    zależy od planu, moduły AI doliczają tokeny, kredyty można dokupić
 *  - https://help.make.com/introduction-to-make-apps.md : plany płatne Core,
 *    Pro, Teams, Enterprise; część aplikacji tylko na planach płatnych
 *  - https://help.make.com/get-started-with-make-mcp-server.md : istnieje plan Free
 *  - https://help.make.com/how-features-use-credits.md : dostawca AI od Make
 *    na wszystkich planach, własne połączenie z dostawcą modelu na płatnych
 *  - https://help.make.com/ai-providers-and-data-zones-in-make.md : strefy
 *    danych US1, US2, EU1, EU2; strefa UE nie gwarantuje, że każde zapytanie
 *    AI zostanie w UE
 *  - https://help.make.com/blueprints.md oraz
 *    https://docs.n8n.io/build/manage-workflows/export-and-import.md : oba
 *    narzędzia eksportują i importują własne przepływy
 * NIE POBRAŁO SIĘ: https://www.make.com/en/pricing i https://www.make.com/en
 * (HTTP 403). Dlatego kwot Make tu NIE MA: jest model rozliczenia, nazwy
 * planów i odesłanie do cennika dostawcy. Region chmury n8n nie został
 * potwierdzony, więc też go nie podajemy.
 * Świadomie POMINIĘTE: agent on-premise w Make (tylko plan Enterprise),
 * Zapier, testy wydajności, liczby użytkowników obu narzędzi.
 * Przykład z 10 krokami i 1000 uruchomień to rachunek poglądowy z definicji
 * operacji i uruchomienia, nie pomiar.
 */
import type { Poradnik } from '../types';

export const n8nCzyMake: Poradnik = {
  slug: 'n8n-czy-make',
  tytul: 'n8n czy Make? Co wybrać do automatyzacji w firmie',

  lead:
    'Make wybierz, gdy chcesz ruszyć szybko i nie chcesz zajmować się serwerem: działa w chmurze dostawcy i ma gotowe połączenia z ponad 3500 aplikacjami. n8n wybierz, gdy dane mają zostać na Twoim serwerze albo gdy przepływy mają wiele kroków: n8n liczy całe uruchomienia, a Make każdy krok osobno. Oba narzędzia łączą programy, których już używasz, i oba pozwalają dołożyć model AI. Budujemy na obu i dobieramy narzędzie do procesu.',

  /* 40 znaków + sufiks marki z layoutu (" · SimpleFast.ai") = 56. */
  metaTitle: 'n8n czy Make: co wybrać do automatyzacji',
  metaDescription:
    'n8n czy Make? Make działa w chmurze i liczy kredyty za każdy krok. n8n liczy całe uruchomienia i może stać na Twoim serwerze. Porównanie dla firmy.',

  data: '2026-12-08',
  dataAktualizacji: '2026-12-08',
  kategoria: 'Automatyzacja',
  tagi: [
    'n8n czy Make',
    'Make vs n8n',
    'narzędzia do automatyzacji',
    'n8n na własnym serwerze',
  ],

  tresc: [
    {
      typ: 'naglowek',
      tekst: 'Czym różni się n8n od Make?',
    },
    {
      typ: 'akapit',
      tekst:
        'Make i n8n to platformy do automatyzacji. Obie łączą pocztę, arkusze, CRM, system do faktur, kalendarz i komunikatory w jeden ciąg, który działa bez ręcznego przepisywania. Różnią się trzema rzeczami: gdzie działają, za co płacisz i ile wiedzy technicznej wymagają.',
    },
    {
      typ: 'tabela',
      naglowki: ['Co porównujemy', 'Make', 'n8n'],
      wiersze: [
        [
          'Gdzie działa',
          'W chmurze dostawcy. Niczego nie instalujesz.',
          'W chmurze n8n albo na Twoim własnym serwerze.',
        ],
        [
          'Za co płacisz',
          'Za kredyty. Każdy krok scenariusza zużywa kredyt.',
          'W chmurze za uruchomienia całego przepływu, bez względu na liczbę kroków. Na własnym serwerze za serwer.',
        ],
        [
          'Wersja bezpłatna',
          'Plan Free.',
          'W chmurze bezpłatny okres próbny. Na własnym serwerze bezpłatna wersja Community.',
        ],
        [
          'Gotowe połączenia',
          'Ponad 3500 aplikacji.',
          'Ponad 500 natywnych integracji i dowolne API przez HTTP.',
        ],
        [
          'Próg wejścia',
          'Budujesz wizualnie, bez pisania kodu.',
          'Budujesz wizualnie i możesz dopisać kod. Własny serwer wymaga wiedzy technicznej.',
        ],
        [
          'Gdzie leżą dane',
          'Na serwerach Make, w strefie danych w Unii Europejskiej albo w USA.',
          'W chmurze u dostawcy. Na własnym serwerze w Twoim środowisku.',
        ],
        [
          'Agenci AI',
          'Aplikacja Make AI Agents na wszystkich planach. Własne połączenie z dostawcą modelu na planach płatnych.',
          'Agenci i węzły AI w każdym planie chmurowym. Podłączasz wybrany model.',
        ],
        [
          'Kto to utrzymuje',
          'Dostawca.',
          'W chmurze dostawca. Na własnym serwerze Ty albo firma, która się nim opiekuje.',
        ],
      ],
      wKarcie: true,
      podpis:
        'n8n czy Make: porównanie dla firmy. Stan na 8 grudnia 2026 według oficjalnych stron i dokumentacji obu narzędzi.',
    },

    {
      typ: 'naglowek',
      tekst: 'Co to jest Make?',
    },
    {
      typ: 'akapit',
      tekst:
        'Make to platforma do automatyzacji, która działa w chmurze. Przepływ nazywa się tu scenariuszem i układasz go z klocków na ekranie, bez pisania kodu. Make ma gotowe połączenia z ponad 3500 aplikacjami, a z pozostałymi łączy się przez API.',
    },
    {
      typ: 'akapit',
      tekst:
        'Make rozlicza kredyty. Jedno uruchomienie modułu, czyli jednego kroku scenariusza, to jedna operacja i jeden kredyt. Przykład z dokumentacji Make: moduł, który wysyła 5 maili, zużywa 5 operacji. Im więcej kroków i im więcej rekordów, tym szybciej schodzą kredyty. Moduły AI potrafią zużywać więcej, bo do kredytów dochodzi zużycie tokenów.',
    },

    {
      typ: 'naglowek',
      tekst: 'Co to jest n8n?',
    },
    {
      typ: 'akapit',
      tekst:
        'n8n to platforma do automatyzacji, którą uruchomisz na dwa sposoby: w chmurze dostawcy albo na własnym serwerze. Przepływ układasz wizualnie, a tam, gdzie gotowy klocek nie wystarcza, można dopisać fragment kodu. n8n ma ponad 500 natywnych integracji i łączy się z dowolnym API przez HTTP.',
    },
    {
      typ: 'akapit',
      tekst:
        'W chmurze n8n płacisz za uruchomienia. Jedno uruchomienie to jeden przebieg całego przepływu, bez względu na to, ile ma kroków. Na własnym serwerze możesz używać bezpłatnej wersji Community, która ma prawie wszystkie funkcje.',
    },
    {
      typ: 'akapit',
      tekst:
        'Kod n8n jest publicznie dostępny, ale n8n sam nie nazywa się open source. Działa na licencji Sustainable Use License, która pozwala używać go bezpłatnie do wewnętrznych celów Twojej firmy.',
    },

    {
      typ: 'sekcja',
      naglowek: 'Ile kosztuje Make, a ile n8n?',
      akapity: [
        'Make ma plan darmowy Free oraz plany płatne Core, Pro, Teams i Enterprise. Cena kredytu zależy od planu. Gdy kredyty skończą się przed końcem okresu, dokupujesz je albo zmieniasz plan. Kwot tu nie podajemy, bo dostawca je zmienia: aktualne znajdziesz w cenniku na make.com.',
        'n8n w chmurze, stan na 8 grudnia 2026 przy płatności rocznej: plan Starter kosztuje 20 euro miesięcznie i obejmuje 2500 uruchomień, a plan Pro 50 euro miesięcznie i 10 tysięcy uruchomień. Jest bezpłatny okres próbny. Cenniki dostawców się zmieniają, więc przed decyzją sprawdź aktualny na n8n.io.',
        'n8n na własnym serwerze: za wersję Community nie płacisz licencji. Płacisz za serwer i za czas osoby, która go pilnuje. Tego kosztu nie ma w cenniku, a trzeba go doliczyć.',
      ],
      wariant: 'quiet',
      chip: 'KOSZTY',
    },

    {
      typ: 'naglowek',
      tekst: 'Jak policzyć koszt dla swojego procesu?',
    },
    {
      typ: 'kroki',
      wariant: 'os',
      kroki: [
        {
          tytul: 'Policz uruchomienia',
          opis: 'Ile razy w miesiącu proces startuje: ile przychodzi maili, formularzy albo faktur.',
        },
        {
          tytul: 'Policz kroki i rekordy',
          opis: 'Ile kroków ma przepływ i ile rekordów przechodzi przez niego za jednym razem.',
        },
        {
          tytul: 'Porównaj oba modele',
          opis: 'W Make pomnóż uruchomienia przez kroki i rekordy, bo każda operacja to kredyt. W n8n weź samą liczbę uruchomień i sprawdź, w którym planie się mieścisz.',
        },
        {
          tytul: 'Dolicz to, czego nie ma w cenniku',
          opis: 'Serwer i jego utrzymanie, jeśli n8n ma stać u Ciebie, oraz zużycie modelu AI, jeśli przepływ z niego korzysta.',
        },
      ],
    },
    {
      typ: 'akapit',
      tekst:
        'Przykład: przepływ ma 10 kroków, uruchamia się 1000 razy w miesiącu i za każdym razem przetwarza jeden rekord. W Make to około 10 tysięcy operacji, czyli 10 tysięcy kredytów. W n8n to 1000 uruchomień. Przy krótkim przepływie, który startuje rzadko, ta różnica jest mała.',
    },

    {
      typ: 'naglowek',
      tekst: 'Kiedy wybrać Make?',
    },
    {
      typ: 'lista',
      punkty: [
        'Zaczynasz od pierwszego procesu i chcesz go mieć szybko, bez stawiania serwera.',
        'Programy, z których korzystasz, są wśród gotowych połączeń Make.',
        'Przepływ jest krótki i uruchamia się umiarkowanie często, więc zużycie kredytów da się przewidzieć.',
        'Nie masz w firmie osoby technicznej i nie chcesz jej potrzebować.',
      ],
    },

    {
      typ: 'naglowek',
      tekst: 'Kiedy wybrać n8n?',
    },
    {
      typ: 'lista',
      punkty: [
        'Dane nie mogą opuścić Twojej infrastruktury. n8n postawisz na własnym serwerze i dane z przepływów zostają u Ciebie.',
        'Przepływy mają wiele kroków albo przetwarzają dużo rekordów. Płacisz za uruchomienie, a nie za każdy krok.',
        'Potrzebujesz nietypowej logiki i dopisania kodu w środku przepływu.',
        'Masz kogoś, kto zajmie się serwerem, albo zostawiasz opiekę wykonawcy.',
      ],
    },

    {
      typ: 'sekcja',
      naglowek: 'Gdzie leżą dane w Make i w n8n?',
      akapity: [
        'W Make organizacja ma ustawioną strefę danych: europejską albo amerykańską. Firma z Polski wybiera strefę w Unii Europejskiej.',
        'Uwaga na funkcje AI. Make zaznacza w dokumentacji, że strefa europejska nie oznacza, że każde zapytanie do modelu AI zostanie przetworzone w Unii. Część funkcji i modeli zawsze idzie przez USA, a własne połączenie z dostawcą modelu zdejmuje tę gwarancję. Jeśli przetwarzasz dane osobowe, sprawdź to przed startem.',
        'W n8n masz dwa warianty. W chmurze dane przechodzą przez serwery dostawcy. Na własnym serwerze zostają w Twoim środowisku, a n8n podaje w dokumentacji, że nie jest wtedy ani administratorem, ani podmiotem przetwarzającym dane z Twoich przepływów.',
        'W naszych wdrożeniach dane zostają w Unii Europejskiej, a umowę powierzenia podpisujemy przed startem prac.',
      ],
      wariant: 'quiet',
      chip: 'DANE',
    },

    {
      typ: 'naglowek',
      tekst: 'n8n czy Make do agentów AI?',
    },
    {
      typ: 'akapit',
      tekst:
        'Oba narzędzia mają dziś agentów AI. W Make jest aplikacja Make AI Agents, dostępna na wszystkich planach. W n8n agenci i węzły AI są w każdym planie chmurowym i podłączasz do nich wybrany model.',
    },
    {
      typ: 'akapit',
      tekst:
        'Samo narzędzie nie przesądza o jakości agenta. Decyduje to, z jakiej wiedzy agent korzysta, co wolno mu zrobić samemu i gdzie człowiek zatwierdza wynik. Dostawcę modelu AI wybierasz Ty, a za zużycie płacisz mu bezpośrednio, bez naszej marży.',
    },

    {
      typ: 'sekcja',
      naglowek: 'Czy da się przenieść automatyzację z Make do n8n?',
      akapity: [
        'Nie jednym kliknięciem. Oba narzędzia pozwalają wyeksportować przepływ do pliku, ale każde zapisuje go we własnym formacie. Przeniesienie oznacza zbudowanie przepływu od nowa w drugim narzędziu.',
        'Najwięcej pracy przy automatyzacji to opisanie procesu, a opis zostaje. Jeśli wiesz, co ma się stać krok po kroku, z jakimi danymi i co robi człowiek, to odtworzenie tego w drugim narzędziu jest pracą techniczną, a nie nowym projektem.',
        'Wybór narzędzia nie jest więc decyzją na zawsze. Ważniejsze jest to, na czyich kontach stoi automatyzacja.',
      ],
      wariant: 'quiet',
      chip: 'UCZCIWIE',
    },

    {
      typ: 'sekcja',
      naglowek: 'Na czyich kontach ma stać automatyzacja?',
      akapity: [
        'Niezależnie od tego, czy wybierzesz Make, czy n8n, zapytaj wykonawcę, na czyich kontach będzie działał automat. U nas masz dwa modele i wybierasz po wdrożeniu, nie na starcie.',
      ],
      punkty: [
        'Przejmujesz infrastrukturę: automat pracuje na Twoich kontach, a abonament wynosi 0 zł.',
        'Zostawiasz projekt u nas: płacisz za opiekę 99-599 zł netto miesięcznie.',
      ],
      wariant: 'quiet',
      chip: 'ZASADA',
    },

    {
      typ: 'naglowek',
      tekst: 'Czego nie załatwi ani Make, ani n8n?',
    },
    {
      typ: 'akapit',
      tekst:
        'Żadne narzędzie nie naprawi procesu, którego nikt nie opisał. Zanim wybierzesz platformę, odpowiedz na trzy pytania.',
    },
    {
      typ: 'lista',
      punkty: [
        'Co uruchamia proces: mail, formularz, nowy wiersz w arkuszu, faktura?',
        'Co ma się stać krok po kroku i w których miejscach decyduje człowiek?',
        'Po czym poznasz, że to działa: ile czasu ma wrócić i co ma przestać ginąć?',
      ],
    },
    {
      typ: 'akapit',
      tekst:
        'Automat bez opieki też prędzej czy później przestanie działać, bo zmieniają się programy, z którymi jest połączony. Ktoś musi tego pilnować, niezależnie od narzędzia.',
    },

    {
      typ: 'naglowek',
      tekst: 'Od czego zacząć, jeśli nie wiesz, co wybrać?',
    },
    {
      typ: 'akapit',
      tekst:
        'Zacznij od procesu, nie od narzędzia. Budujemy na obu platformach, więc na bezpłatnej rozmowie badamy potrzeby: co dziś zabiera czas i z jakich programów korzystasz.',
    },
    {
      typ: 'akapit',
      tekst:
        'Jeśli chcesz sprawdzić automatyzację na jednym procesie, bierzemy go na próbę w pakiecie AI Start za 1990 zł netto. Pełne wdrożenie jednego procesu to zwykle 3000-10000 zł netto, zależnie od liczby integracji. Dwie rundy poprawek są w cenie wdrożenia.',
    },
  ],

  faq: [
    {
      pytanie: 'n8n czy Make: co wybrać na początek?',
      odpowiedz:
        'Jeśli zaczynasz od pierwszego procesu i nie masz osoby technicznej, prościej ruszyć w chmurze, bez stawiania serwera. Własny serwer z n8n ma sens, gdy dane muszą zostać w Twojej infrastrukturze albo gdy przepływów jest dużo i mają wiele kroków. Najpierw opisz proces, potem wybieraj narzędzie.',
    },
    {
      pytanie: 'Czy Make jest darmowy?',
      odpowiedz:
        'Make ma plan darmowy Free i plany płatne: Core, Pro, Teams i Enterprise. W planie darmowym część aplikacji jest niedostępna, a własne połączenie z dostawcą modelu AI wymaga planu płatnego. Limity planów się zmieniają, więc sprawdź je w cenniku Make.',
    },
    {
      pytanie: 'Ile kosztuje Make?',
      odpowiedz:
        'Make rozlicza kredyty: jedna operacja, czyli jedno uruchomienie modułu, to jeden kredyt, a cena kredytu zależy od planu. Koszt rośnie razem z liczbą kroków i rekordów. Aktualne kwoty podaje cennik na make.com.',
    },
    {
      pytanie: 'Czy n8n jest darmowy?',
      odpowiedz:
        'Wersja Community, którą stawiasz na własnym serwerze, jest bezpłatna i ma prawie wszystkie funkcje. Płacisz wtedy za serwer i jego utrzymanie. Chmura n8n jest płatna po bezpłatnym okresie próbnym: stan na 8 grudnia 2026 to od 20 euro miesięcznie przy płatności rocznej.',
    },
    {
      pytanie: 'Czy n8n to open source?',
      odpowiedz:
        'n8n udostępnia kod źródłowy, ale sam nie nazywa się open source. Działa na licencji Sustainable Use License, która pozwala używać go bezpłatnie do wewnętrznych celów firmy. Udostępnianie n8n własnym klientom jako usługi wymaga osobnej umowy z n8n.',
    },
    {
      pytanie: 'Czy mogę zacząć na Make i później przejść na n8n?',
      odpowiedz:
        'Tak, ale przepływ trzeba zbudować od nowa, bo każde narzędzie zapisuje go we własnym formacie. Opis procesu, dostępy i dane zostają, więc to praca techniczna, a nie nowy projekt.',
    },
  ],

  queries: [
    'n8n czy make',
    'make czy n8n',
    'n8n vs make',
    'make vs n8n',
    'n8n czy make co wybrać',
    'ile kosztuje make',
    'czy make jest darmowy',
    'czy n8n jest darmowy',
  ],

  powiazaneUslugi: [
    {
      etykieta: 'Automatyzacja procesów w firmie z AI',
      href: '/uslugi/automatyzacje',
      opis: 'Jeden proces od początku do końca na Make.com albo n8n. AI Start 1990 zł netto.',
    },
    {
      etykieta: 'Wdrożenie AI w firmie: etapy, ceny i terminy',
      href: '/uslugi/wdrozenie-ai',
      opis: 'Wszystkie etapy wdrożenia z ceną i czasem każdego z nich.',
    },
    {
      etykieta: 'Agenci AI dla firm na czacie, w telefonie i w procesach',
      href: '/uslugi/agenci-ai',
      opis: 'Co robi każdy rodzaj agenta AI i od czego zacząć.',
    },
    {
      etykieta: 'Opieka AI: utrzymanie i rozwój automatyzacji',
      href: '/uslugi/opieka-ai',
      opis: 'Kto pilnuje automatyzacji po wdrożeniu i jak to rozliczamy.',
    },
    {
      etykieta: 'Audyt AI firmy: mapa oszczędności czasu',
      href: '/uslugi/audyt-ai',
      opis: 'Sprint Diagnostyczny: 5 dni roboczych, 1490 zł netto, raport PDF z mapą procesów.',
    },
  ],

  powiazaneNarzedzia: [
    {
      etykieta: 'Kalkulator oszczędności',
      href: '/narzedzia#kalkulator-oszczednosci',
      opis: 'Policz, ile godzin i pieniędzy odzyska automatyzacja na Twoim procesie.',
    },
  ],

  powiazanePoradniki: [
    {
      etykieta: 'Ile kosztuje automatyzacja AI w firmie',
      href: '/poradniki/ile-kosztuje-automatyzacja-ai-w-firmie',
      opis: 'Realne widełki wdrożeń automatyzacji i to, od czego zależy cena.',
    },
    {
      etykieta: 'Jak stworzyć agenta AI w firmie? 6 kroków',
      href: '/poradniki/jak-stworzyc-agenta-ai',
      opis: 'Jak powstaje agent AI w firmie, od wyboru zadania po testy.',
    },
    {
      etykieta: 'Jak wybrać agencję AI? 10 pytań, ceny i czerwone flagi',
      href: '/poradniki/jak-wybrac-agencje-ai',
      opis: 'O co zapytać wykonawcę przed podpisaniem umowy i na co uważać.',
    },
    {
      etykieta: 'OCR faktur a KSeF: czy OCR jest jeszcze potrzebny?',
      href: '/poradniki/ocr-faktur-a-ksef',
      opis: 'Jak mają się do siebie odczyt faktur i Krajowy System e-Faktur.',
    },
  ],
};
