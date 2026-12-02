/**
 * PORADNIK: Jak wdrożyć AI w firmie krok po kroku (2026-12-02).
 *
 * PO CO: strona usługi /uslugi/wdrozenie-ai SPADA. GSC tydzień po tygodniu
 * (20.10 - 30.11.2026): wyświetlenia 68/127/95/63/44/45, pozycja 9,7 -> 10,8,
 * kliknięcia 2 -> 0 (3 tyg. do 3 tyg.). W prawdziwym Google.pl 1.12.2026 nie ma
 * nas na 1. ani 2. stronie na „wdrożenie ai w firmie".
 * Analiza szczytu (.seo-przeglad/konkurencja-2026-12-01/strony-konkurencji.md):
 * przy tej frazie 5 z 8 wyników to PORADNIKI, a my wystawiamy stronę oferty.
 * Ten plik daje Google'owi drugi typ strony: instrukcję z punktu widzenia
 * właściciela firmy, bez cennika w roli głównej.
 *
 * PODZIAŁ RÓL (żeby strony nie gryzły się o to samo):
 *  - /uslugi/wdrozenie-ai: oferta, etapy z ceną, cennik modeli rozliczenia
 *  - /poradniki/ile-trwa-wdrozenie-ai: pytania o CZAS
 *  - ten poradnik: JAK się do tego zabrać i w jakiej kolejności
 * Strony usługi nie zmieniamy w treści, dostaje tylko link do poradnika.
 *
 * ŹRÓDŁA FAKTÓW (zero nowych liczb, wszystko już stoi w serwisie):
 *  - cztery elementy wdrożenia, „kiedy AI się nie opłaca", co przygotować,
 *    porównanie „na własną rękę a z nami", RODO i umowa powierzenia, wybór
 *    silnika i konto u dostawcy, etapy i ceny, dwie rundy poprawek, opieka:
 *    lib/uslugi/wdrozenie-ai.ts
 *  - najczęstsze błędy (narzędzie kupione, bo modne; nie ten proces; decyzje
 *    na ślepo; wszystko naraz): lib/uslugi/audyt-ai.ts
 *  - czasy budowy: lib/poradniki/poradniki/ile-trwa-wdrozenie-ai.ts
 * Świadomie POMINIĘTE: dotacje (obietnica dotyczy rozmowy, a bezpłatna rozmowa
 * to wyłącznie badanie potrzeb, decyzja Pawła), nazwy modeli, liczby z realizacji.
 */
import type { Poradnik } from '../types';

export const jakWdrozycAiWFirmie: Poradnik = {
  slug: 'jak-wdrozyc-ai-w-firmie',
  tytul: 'Jak wdrożyć AI w firmie krok po kroku?',

  lead:
    'Wdrożenie AI w firmie zaczyna się od jednego powtarzalnego procesu, a nie od zakupu narzędzia. Najpierw wybierasz robotę, która wraca codziennie, liczysz, ile godzin zjada, i sprawdzasz, czy AI w ogóle się tu opłaca. Potem zbierasz materiały, budujesz rozwiązanie na swoich danych i testujesz je, zanim dołożysz kolejny proces. Poniżej siedem kroków w kolejności, w jakiej prowadzimy je u klientów.',

  /* 37 znaków + sufiks marki z layoutu (" · SimpleFast.ai") = 53. */
  metaTitle: 'Jak wdrożyć AI w firmie krok po kroku',
  metaDescription:
    'Jak wdrożyć AI w firmie: 7 kroków od wyboru procesu po testy i odbiór. Kiedy AI się nie opłaca, co przygotować i jak nie przepalić budżetu na start.',

  data: '2026-12-02',
  dataAktualizacji: '2026-12-02',
  kategoria: 'Automatyzacja',
  tagi: [
    'wdrożenie AI w firmie',
    'jak wdrożyć AI',
    'wdrażanie AI krok po kroku',
    'AI dla firm',
  ],

  tresc: [
    {
      typ: 'naglowek',
      tekst: 'Na czym polega wdrożenie AI w firmie?',
    },
    {
      typ: 'akapit',
      tekst:
        'Wdrożenie AI to oddanie sztucznej inteligencji jednej, konkretnej roboty, którą dziś wykonuje człowiek. AI pracuje wtedy na danych Twojej firmy i w narzędziach, których już używasz. Sama licencja na czat AI wdrożeniem jeszcze nie jest. Każde wdrożenie składa się z czterech elementów:',
    },
    {
      typ: 'lista',
      punkty: [
        'Proces: jedna powtarzalna czynność, a nie AI w całej firmie naraz.',
        'Wiedza firmy: cennik, oferty, opisy produktów i procedury, na których AI ma się opierać.',
        'Integracje: połączenie z pocztą, arkuszami, CRM, kalendarzem albo komunikatorami, których już używasz.',
        'Człowiek z ostatnim słowem: Ty ustawiasz zasady, widzisz każdy krok i możesz system zatrzymać.',
      ],
    },
    {
      typ: 'akapit',
      tekst:
        'Dlatego dobre wdrożenie mierzy się godzinami zdjętymi z zespołu, a nie liczbą kupionych narzędzi.',
    },

    {
      typ: 'naglowek',
      tekst: 'Jak wdrożyć AI w firmie w 7 krokach?',
    },
    {
      typ: 'kroki',
      wariant: 'os',
      kroki: [
        {
          tytul: 'Wybierz jeden powtarzalny proces',
          opis: 'Szukaj roboty, która wraca codziennie i nie wymaga ludzkiej oceny: odpowiedzi na te same pytania, przepisywanie danych z maila do systemu, potwierdzenia, przypomnienia, raporty.',
        },
        {
          tytul: 'Policz, ile godzin zjada',
          opis: 'Zapisz, ile razy w tygodniu ta czynność wraca i ile trwa. Kalkulator oszczędności na naszej stronie z narzędziami zamienia te godziny na kwotę roczną.',
        },
        {
          tytul: 'Sprawdź, czy AI się tu opłaca',
          opis: 'Proces, który zdarza się raz na kwartał, nie zdąży na siebie zarobić. Kilka pytań w tygodniu taniej obsłużyć samemu. Pełną listę takich sytuacji znajdziesz niżej.',
        },
        {
          tytul: 'Spisz proces i zbierz materiały',
          opis: 'AI odpowiada na podstawie tego, co już masz: cennika, ofert, opisów produktów, procedur. Materiały nie muszą być poukładane. Jeśli proces jest tylko w głowach ludzi, najpierw trzeba go spisać.',
        },
        {
          tytul: 'Dobierz narzędzie do roboty',
          opis: 'Chatbot odpowiada klientom na stronie i w komunikatorach. Voicebot odbiera telefon. Automatyzacja przenosi dane między systemami. Agent AI wykonuje pracę: czyta maila, wystawia ofertę, robi raport.',
        },
        {
          tytul: 'Ustal zasady dla danych',
          opis: 'Przed startem podpisz umowę powierzenia danych i zdecyduj, co nie trafia do bazy wiedzy: dane osobowe klientów, marże, dokumenty kadrowe.',
        },
        {
          tytul: 'Zbuduj na jednym procesie, przetestuj, potem dokładaj',
          opis: 'Rozwiązanie powstaje na Twoich danych i przechodzi testy, zanim je odbierzesz. Kolejny proces dokładasz dopiero wtedy, gdy pierwszy działa.',
        },
      ],
    },
    {
      typ: 'akapit',
      tekst:
        'Każdy krok jest mały i odwracalny. Dzięki temu nie zamrażasz budżetu na miesiące i w każdej chwili wiesz, co już działa.',
    },

    {
      typ: 'sekcja',
      naglowek: 'Kiedy wdrożenie AI się nie opłaca?',
      akapity: [
        'To pytanie warto zadać przed zakupem, a nie po nim. AI wpięte nie tam, gdzie trzeba, to wydane pieniądze, stracony czas i zespół, który przestaje wierzyć w sens zmian.',
      ],
      punkty: [
        'Proces zdarza się raz na kwartał. Automat nie zdąży na siebie zarobić.',
        'Pytań jest kilka w tygodniu. Przy takiej skali odpisanie samemu wychodzi taniej.',
        'Procesu nikt nie spisał. Wtedy pierwszym krokiem jest jego spisanie, a dopiero potem AI.',
        'Każda sprawa wymaga decyzji człowieka. AI zbierze kontekst i odda rozmowę, ale jej nie domknie.',
        'Coś taniej wychodzi zrobić samemu. Taki punkt powinien trafić na listę rzeczy, których się nie rusza.',
      ],
      wariant: 'edge',
      chip: 'UCZCIWIE',
    },

    {
      typ: 'naglowek',
      tekst: 'Co przygotować przed wdrożeniem AI?',
    },
    {
      typ: 'akapit',
      tekst:
        'Do samej budowy potrzebny jest komplet materiałów. Od dnia, w którym go przekazujesz, liczy się czas realizacji, więc im pełniejszy komplet, tym szybciej AI zaczyna pracować.',
    },
    {
      typ: 'lista',
      punkty: [
        'Opis procesu, który oddajesz AI, i dostępy do narzędzi, w których ma pracować.',
        'Materiały do bazy wiedzy: cennik, oferty, opisy produktów, procedury.',
        'Lista systemów, z którymi AI ma się łączyć, na przykład CRM, sklep, kalendarz.',
        'Jedna osoba decyzyjna do testów i odbioru, a nie cały zespół.',
      ],
    },

    {
      typ: 'naglowek',
      tekst: 'Wdrażać AI samodzielnie czy z firmą wdrożeniową?',
    },
    {
      typ: 'akapit',
      tekst:
        'Część rzeczy zrobisz sam i bywa to najtańsza droga. Różnica pojawia się tam, gdzie AI ma pracować na danych firmy i łączyć się z kilkoma systemami. Tak wygląda porównanie obu dróg na naszym przykładzie:',
    },
    {
      typ: 'tabela',
      naglowki: ['Co porównujesz', 'Na własną rękę', 'Z SimpleFast.ai'],
      wiersze: [
        [
          'Punkt startu',
          'Narzędzie z reklamy albo to, które jest modne',
          'Proces, który zjada najwięcej godzin',
        ],
        [
          'Pierwszy wydatek',
          'Licencje i godziny prób, zanim wiesz, czy to działa',
          '0 zł za rozmowę, potem 1490 zł netto odliczane od wdrożenia',
        ],
        [
          'Termin',
          'Nie wiadomo, kiedy koniec',
          'Dni robocze liczone od przekazania materiałów',
        ],
        [
          'Dane',
          'Nie wiesz, gdzie trafiają',
          'Umowa powierzenia przed startem',
        ],
        [
          'Gdy coś nie działa',
          'Szukasz przyczyny sam',
          'Poprawiamy to, co nie zadziałało po naszej stronie, także po odbiorze',
        ],
        [
          'Po wdrożeniu',
          'Zostajesz sam z narzędziem',
          'Przejmujesz infrastrukturę i płacisz 0 zł abonamentu albo zostawiasz ją pod opieką',
        ],
      ],
      wKarcie: true,
      podpis:
        'Wdrażanie AI na własną rękę a wdrożenie z firmą. Kwoty netto, stan na grudzień 2026.',
    },

    {
      typ: 'sekcja',
      naglowek: 'Jakie błędy firmy popełniają najczęściej?',
      akapity: [
        'Problem zwykle nie leży w tym, że AI nie działa. Leży w tym, że nikt nie pokazał, od czego zacząć.',
      ],
      punkty: [
        'Narzędzie kupione, bo było modne. Po miesiącu nikt go nie używa, a abonament dalej leci.',
        'Automatyzacja nie tego procesu. Automat obsługuje coś, co zdarza się raz na kwartał, a codzienna robota dalej idzie ręcznie.',
        'Decyzja pod presją reklamy albo sprzedawcy, a nie na podstawie własnych procesów.',
        'Wszystko naraz. Jeden dobrze dobrany proces daje zwrot szybciej niż pięć zaczętych jednocześnie.',
      ],
      wariant: 'quiet',
      chip: 'BŁĘDY',
    },

    {
      typ: 'naglowek',
      tekst: 'Czy da się wdrożyć AI bez działu IT?',
    },
    {
      typ: 'akapit',
      tekst:
        'Tak. Mała firma nie potrzebuje własnego działu IT, jeśli stronę techniczną bierze na siebie wykonawca: dobiera narzędzie, wpina je w to, czego już używasz, a po odbiorze może je utrzymywać. Po Twojej stronie zostają dwie rzeczy: powiedzieć, co uwiera w codziennej pracy, i wskazać jedną osobę do testów. Poczta, arkusze i CRM zostają te same.',
    },

    {
      typ: 'sekcja',
      naglowek: 'Kto wybiera silnik AI i czyje jest konto?',
      akapity: [
        'Model językowy to silnik, na którym pracuje chatbot, voicebot albo agent AI. U nas wybierasz go Ty spośród trzech dostawców: OpenAI, Anthropic albo Google.',
        'Konto u dostawcy należy do Ciebie. Za zużycie płacisz mu bezpośrednio, bez naszej marży, więc faktura za pracę modelu przychodzi prosto do Ciebie.',
      ],
      wariant: 'quiet',
      chip: 'SILNIK',
    },

    {
      typ: 'naglowek',
      tekst: 'Ile kosztuje i ile trwa wdrożenie AI w firmie?',
    },
    {
      typ: 'akapit',
      tekst:
        'U nas wdrożenie idzie etapami i każdy etap ma jawną cenę netto. Bezpłatna rozmowa trwa około 30 minut i służy zbadaniu potrzeb. Sprint Diagnostyczny, czyli audyt AI, kosztuje 1490 zł netto, trwa 5 dni roboczych i odliczamy go od wdrożenia. AI Start, czyli jeden proces na próbę, kosztuje 1990 zł netto.',
    },
    {
      typ: 'akapit',
      tekst:
        'Dalej cena zależy od narzędzia: chatbot od 1790 zł netto, voicebot 2500 zł netto w wersji prostej albo 5000-9000 zł netto z integracjami, automatyzacja procesu 3000-10000 zł netto. Budowa trwa od 1-2 do 25 dni roboczych, licząc od przekazania kompletu materiałów. Dwie rundy testów i poprawek są w cenie.',
    },

    {
      typ: 'sekcja',
      naglowek: 'Co dzieje się po pierwszym wdrożeniu?',
      akapity: [
        'Po odbiorze wybierasz jedną z dwóch dróg. Możesz przejąć infrastrukturę i płacić 0 zł abonamentu. Możesz też zostawić projekt pod naszą opieką: chatbot i automatyzacje to 99-599 zł netto miesięcznie, voicebot 299-1500 zł netto miesięcznie.',
        'Kolejny proces dokładasz dopiero wtedy, gdy pierwszy się spina. Tak buduje się AI w firmie bez ryzyka, że coś zostanie w połowie.',
      ],
      wariant: 'quiet',
      chip: 'PO ODBIORZE',
    },
  ],

  faq: [
    {
      pytanie: 'Od czego zacząć wdrażanie AI w firmie?',
      odpowiedz:
        'Od jednego procesu, który powtarza się codziennie i zjada najwięcej godzin, na przykład odpowiedzi na te same pytania albo przepisywanie danych z maila do systemu. Jeśli nie wiesz, który to proces, pomaga test gotowości firmy na AI: osiem pytań o procesy, dane i ludzi, a na koniec trzy rekomendacje.',
    },
    {
      pytanie: 'Ile kosztuje wdrożenie AI w firmie?',
      odpowiedz:
        'Zależy od narzędzia. U nas chatbot zaczyna się od 1790 zł netto, voicebot od 2500 zł netto, a automatyzacja jednego procesu kosztuje 3000-10000 zł netto. Na próbę można wziąć jeden proces w pakiecie AI Start za 1990 zł netto. Audyt AI kosztuje 1490 zł netto i odliczamy go od wdrożenia.',
    },
    {
      pytanie: 'Ile trwa wdrożenie AI w firmie?',
      odpowiedz:
        'Od 1-2 do 25 dni roboczych, zależnie od narzędzia i liczby integracji. Prosty chatbot powstaje w 1-2 dni robocze, prosty voicebot w 3-5 dni, a rozwiązania z integracjami dłużej. Czas liczymy od przekazania kompletu materiałów, nie od podpisania umowy.',
    },
    {
      pytanie: 'Czy da się wdrożyć AI bez działu IT?',
      odpowiedz:
        'Tak. Stronę techniczną bierze na siebie wykonawca: dobiera narzędzie, łączy je z pocztą, arkuszami i CRM, których już używasz, a po odbiorze może je utrzymywać. Ty wskazujesz proces i jedną osobę do testów.',
    },
    {
      pytanie: 'Czy wdrożenie AI jest zgodne z RODO?',
      odpowiedz:
        'Może być, jeśli zasady ustalisz przed startem. My przetwarzamy dane zgodnie z RODO i AI Act, a umowę powierzenia podpisujemy przed wdrożeniem. Do dostawcy modelu trafia tylko treść potrzebna do odpowiedzi. Rozmówca od początku wie, że rozmawia z AI.',
    },
    {
      pytanie: 'Czy AI zastąpi moich pracowników?',
      odpowiedz:
        'Nie. AI przejmuje to, co ludzi zatrzymuje: przepisywanie maili, faktur i raportów. Zespół zajmuje się klientem i sprawami, które wymagają decyzji, a ostatnie słowo zostaje po stronie człowieka.',
    },
  ],

  queries: [
    'jak wdrożyć ai w firmie',
    'wdrożenie ai w firmie',
    'wdrożenie ai w firmie krok po kroku',
    'wdrażanie ai w firmie',
    'od czego zacząć wdrażanie ai',
    'wdrożenie sztucznej inteligencji w firmie',
  ],

  powiazaneUslugi: [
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
      etykieta: 'Automatyzacja procesów w firmie z AI',
      href: '/uslugi/automatyzacje',
      opis: 'Dane przechodzą między systemami bez przepisywania.',
    },
    {
      etykieta: 'Agenci AI dla firm na czacie, w telefonie i w procesach',
      href: '/uslugi/agenci-ai',
      opis: 'Co robi każdy rodzaj agenta AI i od czego zacząć.',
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
      etykieta: 'Ile czasu trwa wdrożenie agenta AI w firmie?',
      href: '/poradniki/ile-trwa-wdrozenie-ai',
      opis: 'Czasy budowy każdego rodzaju agenta i to, od kiedy liczy się termin.',
    },
    {
      etykieta: 'Audyt AI w firmie: co to jest, co obejmuje i ile kosztuje?',
      href: '/poradniki/audyt-ai-co-to-jest',
      opis: 'Co sprawdza audyt, co po nim dostajesz i kiedy wystarczy sama rozmowa.',
    },
    {
      etykieta: 'Ile kosztuje agent AI dla firmy? Cennik wdrożenia 2026',
      href: '/poradniki/ile-kosztuje-wdrozenie-ai-agenta-dla-firmy',
      opis: 'Ceny agentów na czacie, w telefonie i w procesach oraz koszty utrzymania.',
    },
    {
      etykieta: 'Ile kosztuje automatyzacja AI w firmie',
      href: '/poradniki/ile-kosztuje-automatyzacja-ai-w-firmie',
      opis: 'Realne widełki wdrożeń automatyzacji i to, od czego zależy cena.',
    },
  ],
};
