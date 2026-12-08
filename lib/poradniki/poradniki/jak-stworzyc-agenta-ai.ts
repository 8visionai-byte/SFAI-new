/**
 * PORADNIK: Jak stworzyć agenta AI w firmie (2026-12-08).
 *
 * PO CO: pytania o TWORZENIE agenta nie mają własnej strony. Dziś łapią je
 * poradnik o koszcie agenta i strona asystenta prezesa, obie przypadkiem.
 * GSC, pomiar 8.12.2026 (.seo-przeglad/monitor/2026-12-08-frazy.csv), 0 kliknięć,
 * pozycje ok. 3 przy pojedynczych wyświetleniach:
 *  - jak stworzyć własnego agenta ai (3 wyśw. w 28 dni, poz. 3,0)
 *  - jak stworzyc agenta ai, jak zbudować agenta ai, jak zrobic agenta ai,
 *    agent ai jak stworzyć, tworzenie agentów ai, jak zbudować własnego agenta ai,
 *    co to jest agent ai i jak go stworzyć (po 1-2 wyśw., poz. 2-3)
 *  - jak stworzyc swojego agenta ai, jak zrobic wlasnego agenta ai
 *    (łapie /uslugi/asystent-prezesa)
 * Temat nr 1 z planu poradników w raporcie .seo-przeglad/raporty/2026-11-23.md
 * (sekcja 5 i punkt B1): ok. 10 wariantów pytania, pytanie w bloku Więcej pytań.
 * Google.pl 8.12.2026, blok Więcej pytań przy frazie głównej: Ile kosztuje
 * stworzenie agenta AI? Jak zrobić agenta w ChatGPT? Czy tworzenie agentów AI
 * jest trudne? Skąd wziąć agenta AI? Wszystkie cztery mają tu odpowiedź.
 *
 * UWAGA (naczynia połączone, kanibalizacja): w tytule, H1 i nagłówkach NIE MA
 * fraz stron usług: agent ai dla firm, agenci ai dla firm (/uslugi/agenci-ai),
 * asystent ai dla prezesa (/uslugi/asystent-prezesa). Dlatego H1 mówi
 * o agencie w firmie, a asystent prezesa występuje jako osobisty asystent AI
 * dla jednej osoby. Do obu stron poradnik linkuje. Ten plik nie dotyka
 * żadnej strony usługi.
 *
 * ŹRÓDŁA FAKTÓW (zero nowych liczb, wszystko już stoi w serwisie):
 *  - definicja agenta, zdanie o chatbocie i agencie, zwykły czat AI a agent,
 *    granice (co robi sam, co zatwierdza człowiek), trzy przykłady granic,
 *    lista sytuacji, w których agent nie jest potrzebny, konto u dostawcy
 *    modelu po stronie klienta i brak marży, zaczynanie od najmniejszej
 *    działającej wersji: lib/uslugi/agenci-ai.ts
 *  - agent na czacie 1790 zł netto i 1-2 dni robocze, z integracjami
 *    8000-15000 zł netto i 5-10 dni roboczych, opieka 99-599 zł netto
 *    miesięcznie albo 0 zł: lib/uslugi/agenci-ai.ts, lib/uslugi/chatboty.ts
 *  - agent głosowy 2500 zł netto i 3-5 dni roboczych, z integracjami
 *    5000-9000 zł netto i 5-25 dni roboczych, opieka 299-1500 zł netto
 *    miesięcznie albo 0 zł: lib/uslugi/voiceboty.ts, lib/uslugi/agenci-ai.ts
 *  - osobisty asystent 4999 zł netto, 5-10 dni roboczych, serwery 199 zł netto
 *    miesięcznie, pracuje tylko na udostępnionych plikach:
 *    lib/uslugi/asystent-prezesa.ts
 *  - AI Start 1990 zł netto, Sprint Diagnostyczny 1490 zł netto i 5 dni
 *    roboczych, kwota odliczana od wdrożenia, rozmowa około 30 minut, dwie
 *    rundy testów i poprawek w cenie, przepływy budowane między innymi na
 *    Make.com i n8n: lib/uslugi/wdrozenie-ai.ts, lib/uslugi/automatyzacje.ts
 *  - czas liczony od kompletu materiałów, najdłużej trwa zebranie wiedzy:
 *    lib/uslugi/podstrony/chatboty-wdrozenie.ts (za poradnikiem
 *    ile-trwa-wdrozenie-ai.ts)
 *  - około 85% draftów odpowiedzi w biurze obsługi klienta:
 *    lib/uslugi/agenci-ai.ts, lib/realizacje/auto-email-bok.ts
 *
 * FAKTY ZEWNĘTRZNE: tylko ogólne, bez liczb i bez nazw funkcji cudzych
 * produktów. Zdanie o kreatorach asystentów w popularnych czatach AI oraz
 * opis platform automatyzacji (przepływ składany z kroków) nie podają cen ani
 * limitów. Ceny narzędzi i modeli świadomie pominięte (odesłanie do cenników
 * dostawców).
 * Świadomie POMINIĘTE: na jakim modelu działa bot na naszej stronie (spór
 * opisany w lib/uslugi/chatboty.ts), nazwy dostawców modeli, szczegóły
 * rozliczenia zwrotu (są w poradniku o koszcie agenta, link niżej).
 * Bezpłatna rozmowa opisana wyłącznie jako badanie potrzeb (decyzja Pawła).
 */
import type { Poradnik } from '../types';

export const jakStworzycAgentaAi: Poradnik = {
  slug: 'jak-stworzyc-agenta-ai',
  tytul: 'Jak stworzyć agenta AI w firmie? 6 kroków',

  lead:
    'Agenta AI stworzysz na trzy sposoby: w gotowym kreatorze bez kodu, na platformie automatyzacji takiej jak n8n albo Make, albo zlecając budowę. Kroki są zawsze te same: jedno zadanie, spisana wiedza, dostępy do systemów, zasady i granice, testy na prawdziwych sprawach, a potem nadzór. Gotowego agenta do jednego zadania wdrażamy od 1790 zł netto w 1-2 dni robocze, a agenta z integracjami w 5-25 dni roboczych.',

  /* 41 znaków + sufiks marki z layoutu (" · SimpleFast.ai", 16) = 57.
     Tytuł = H1 co do znaku, żeby Google nie podmieniał tytułu na H1. */
  metaTitle: 'Jak stworzyć agenta AI w firmie? 6 kroków',
  metaDescription:
    'Agenta AI stworzysz w kreatorze bez kodu, na platformie automatyzacji albo zlecając budowę. 6 kroków, typowe błędy, ceny od 1790 zł netto i czas.',

  data: '2026-12-08',
  dataAktualizacji: '2026-12-08',
  kategoria: 'Automatyzacja',
  tagi: [
    'jak stworzyć agenta AI',
    'własny agent AI',
    'tworzenie agentów AI',
    'jak zbudować agenta AI',
  ],

  tresc: [
    {
      typ: 'naglowek',
      tekst: 'Co to jest agent AI i z czego się składa?',
    },
    {
      typ: 'akapit',
      tekst:
        'Agent AI to program, który dostaje zadanie i sam je wykonuje w Twoich narzędziach: odpowiada klientowi, sprawdza kalendarz, zapisuje dane w CRM, przygotowuje odpowiedź na maila. Chatbot odpowiada, agent działa.',
    },
    {
      typ: 'akapit',
      tekst:
        'Każdy agent, prosty czy rozbudowany, składa się z tych samych pięciu części. Gdy którejś brakuje, agent albo zmyśla, albo nic nie może zrobić.',
    },
    {
      typ: 'tabela',
      naglowki: ['Część', 'Co to jest', 'Przykład'],
      wiersze: [
        [
          'Model AI, czyli silnik',
          'Program, który rozumie tekst i decyduje, co zrobić dalej',
          'Model wybranego dostawcy, na Twoim koncie',
        ],
        [
          'Instrukcja',
          'Opis roli: co agent robi, jakim tonem i czego mu nie wolno',
          'Odpowiadaj tylko z cennika i regulaminu, nie obiecuj rabatów',
        ],
        [
          'Wiedza',
          'Materiały firmy, z których agent bierze odpowiedzi',
          'Oferta, cennik, procedury, najczęstsze pytania klientów',
        ],
        [
          'Narzędzia i dostępy',
          'Systemy, w których agent może coś sprawdzić albo zapisać',
          'Kalendarz, CRM, poczta, sklep',
        ],
        [
          'Granice',
          'Lista rzeczy, które agent robi sam, i tych, które zatwierdza człowiek',
          'Mail wychodzi do klienta dopiero po kliknięciu pracownika',
        ],
      ],
      wKarcie: true,
      podpis:
        'Z czego składa się agent AI: pięć części, które trzeba przygotować niezależnie od narzędzia.',
    },

    {
      typ: 'sekcja',
      naglowek: 'Czym agent AI różni się od zwykłego czatu AI?',
      akapity: [
        'Zwykły czat AI nie zna Twojej firmy i nie ma dostępu do Twoich plików ani systemów. Za każdym razem tłumaczysz mu, czym się zajmujesz, a gotową odpowiedź i tak sam przenosisz tam, gdzie ma trafić.',
        'Agent pracuje na Twojej wiedzy i w Twoich narzędziach. Wchodzi w udostępnione pliki i systemy i działa na nich, zamiast tylko podpowiadać, co zrobić.',
      ],
      wariant: 'quiet',
      chip: 'RÓŻNICA',
    },

    {
      typ: 'naglowek',
      tekst: 'Jak stworzyć własnego agenta AI? Trzy drogi',
    },
    {
      typ: 'akapit',
      tekst:
        'Własnego agenta AI zbudujesz sam w kreatorze, złożysz na platformie automatyzacji albo zlecisz. Wybór zależy od tego, gdzie agent ma pracować i kto będzie go potem utrzymywał.',
    },
    {
      typ: 'tabela',
      naglowki: ['Droga', 'Jak to wygląda', 'Kiedy wystarczy', 'Gdzie się kończy'],
      wiersze: [
        [
          'Gotowy kreator bez kodu',
          'Wpisujesz instrukcję i dodajesz materiały w kreatorze asystenta, który mają popularne czaty AI',
          'Agent ma pomagać jednej osobie w pisaniu i szukaniu w dokumentach',
          'Zwykle zostaje w oknie czatu i nie pracuje w systemach firmy',
        ],
        [
          'Platforma automatyzacji, na przykład n8n albo Make',
          'Składasz przepływ z kroków: co uruchamia agenta, co robi model AI i co dzieje się dalej w Twoich narzędziach',
          'Proces jest jasny, a w firmie jest osoba, która ma czas na budowę i poprawki',
          'Ktoś musi to potem utrzymywać i pilnować błędów',
        ],
        [
          'Zlecenie budowy',
          'Wykonawca zbiera wiedzę, łączy systemy, testuje i oddaje działającego agenta',
          'Agent ma rozmawiać z klientami albo zapisywać dane w kilku systemach',
          'Koszt startu jest wyższy niż przy samodzielnej budowie',
        ],
      ],
      wKarcie: true,
      podpis:
        'Trzy drogi do własnego agenta AI: kreator bez kodu, platforma automatyzacji i zlecenie budowy.',
    },
    {
      typ: 'akapit',
      tekst:
        'Najczęstszy błąd to wybór cięższej drogi, niż potrzeba. My też zaczynamy od najmniejszej działającej wersji, bez płacenia za funkcje na zapas.',
    },

    {
      typ: 'naglowek',
      tekst: 'Jak zbudować agenta AI krok po kroku?',
    },
    {
      typ: 'akapit',
      tekst:
        'Tych sześć kroków jest takich samych w każdej z trzech dróg. Zmienia się tylko to, kto je wykonuje: Ty, osoba z Twojego zespołu albo wykonawca.',
    },
    {
      typ: 'kroki',
      wariant: 'os',
      kroki: [
        {
          tytul: 'Wybierz jedno zadanie',
          opis: 'Zacznij od jednego powtarzalnego zajęcia, na przykład odpowiadania na maile biura obsługi albo odbierania telefonów po godzinach. Wąski zakres da się przetestować i rozliczyć.',
        },
        {
          tytul: 'Spisz wiedzę',
          opis: 'Agent nie wymyśli procedury, której nikt nie spisał. Zbierz ofertę, cennik, zasady firmy i najczęstsze pytania klientów razem z odpowiedziami.',
        },
        {
          tytul: 'Daj dostępy tylko do tego, czego agent potrzebuje',
          opis: 'Wypisz systemy, w których agent ma coś sprawdzić albo zapisać, na przykład kalendarz, CRM albo sklep. Czego mu nie udostępnisz, tego nie dotknie.',
        },
        {
          tytul: 'Ustal zasady i granice',
          opis: 'Zapisz, co agent robi sam, a co pokazuje człowiekowi do akceptacji. Zapisz też, co ma zrobić, gdy czegoś nie wie: przekazać sprawę człowiekowi, a nie zgadywać.',
        },
        {
          tytul: 'Przetestuj na prawdziwych sprawach',
          opis: 'Daj agentowi prawdziwe pytania i maile z ostatnich tygodni, także te trudne. U nas dwie rundy testów i poprawek są w cenie wdrożenia.',
        },
        {
          tytul: 'Uruchom i nadzoruj',
          opis: 'Po starcie ktoś regularnie przegląda, co agent zrobił, i uzupełnia jego wiedzę. W każdej chwili możesz go poprawić albo zatrzymać.',
        },
      ],
    },

    {
      typ: 'sekcja',
      naglowek: 'Gdzie agent AI potrzebuje zgody człowieka?',
      akapity: [
        'Wszędzie tam, gdzie stawka jest wysoka. Agent wykonuje pracę, pokazuje wynik i czeka na akceptację. Granice ustala się na starcie, zanim agent zobaczy pierwszego klienta.',
        'Tak działa to na naszych wdrożeniach. W biurze obsługi klienta Instytutu Kryptografii około 85% draftów odpowiedzi pisze AI, a wysyłkę zatwierdza pracownik.',
      ],
      punkty: [
        'Agent do maili: nic nie wychodzi do klienta bez kliknięcia pracownika.',
        'Agent do rekrutacji: robi odsiew, a decyzję o zatrudnieniu podejmuje człowiek.',
        'Agent głosowy: sprawę, która go przerasta, spisuje i oddaje człowiekowi.',
      ],
      wariant: 'edge',
      chip: 'ZASADA',
    },

    {
      typ: 'naglowek',
      tekst: 'Jakie błędy najczęściej psują agenta AI?',
    },
    {
      typ: 'lista',
      punkty: [
        'Agent do wszystkiego naraz. Im szerszy zakres, tym trudniej go przetestować i tym więcej pomyłek.',
        'Wiedza w głowach zamiast w dokumentach. Agent odpowiada z tego, co dostał, a pustych miejsc nie powinien uzupełniać sam.',
        'Za szerokie dostępy. Agent ma widzieć tylko te systemy, których potrzebuje do swojego zadania.',
        'Brak człowieka przy ważnych decyzjach. Wysyłka do klienta, pieniądze i zatrudnienie wymagają akceptacji.',
        'Testy na wymyślonych przykładach. Prawdziwe pytania klientów są inne niż te, które przychodzą do głowy przy biurku.',
        'Brak osoby, która odpowiada za agenta po starcie. Wtedy wiedza się starzeje, a błędy zostają.',
      ],
    },

    {
      typ: 'naglowek',
      tekst: 'Ile kosztuje stworzenie agenta AI?',
    },
    {
      typ: 'akapit',
      tekst:
        'Przy samodzielnej budowie płacisz głównie swoim czasem oraz za narzędzia i zużycie modelu AI. Te ceny ustalają dostawcy, więc sprawdź ich aktualne cenniki. Przy zleceniu płacisz za wdrożenie. Nasze ceny netto i czasy budowy są w tabeli.',
    },
    {
      typ: 'tabela',
      naglowki: ['Rodzaj agenta', 'Cena netto', 'Czas budowy'],
      wiersze: [
        [
          'Agent na czacie do jednego zadania, bez integracji',
          'od 1790 zł',
          '1-2 dni robocze',
        ],
        [
          'Agent na czacie z integracjami (CRM, kalendarz, sklep)',
          '8000-15000 zł',
          '5-10 dni roboczych',
        ],
        [
          'Agent głosowy prosty, odbiera telefony',
          '2500 zł',
          '3-5 dni roboczych',
        ],
        [
          'Agent głosowy z integracjami, na przykład z kalendarzem',
          '5000-9000 zł',
          '5-25 dni roboczych',
        ],
        [
          'Osobisty asystent AI dla jednej osoby',
          '4999 zł',
          '5-10 dni roboczych',
        ],
        [
          'Jeden proces na próbę (AI Start)',
          '1990 zł',
          'termin podajemy po rozmowie',
        ],
      ],
      wKarcie: true,
      podpis:
        'Ile kosztuje stworzenie agenta AI na zlecenie. Kwoty netto, czas liczony od przekazania kompletu materiałów.',
    },
    {
      typ: 'akapit',
      tekst:
        'Po odbiorze masz dwie możliwości. Przejmujesz infrastrukturę i płacisz 0 zł abonamentu albo zostawiasz agenta u nas pod opieką: 99-599 zł netto miesięcznie przy czacie i 299-1500 zł netto miesięcznie przy telefonie. Przy osobistym asystencie serwery kosztują 199 zł netto miesięcznie. Konto u dostawcy modelu należy do Ciebie, a za zużycie płacisz mu bezpośrednio, bez naszej marży.',
    },
    {
      typ: 'akapit',
      tekst:
        'Pełne widełki, koszty miesięczne i sposób liczenia zwrotu rozpisaliśmy w osobnym poradniku o tym, ile kosztuje agent AI. Link znajdziesz niżej.',
    },

    {
      typ: 'naglowek',
      tekst: 'Ile trwa stworzenie agenta AI?',
    },
    {
      typ: 'akapit',
      tekst:
        'Na zlecenie od 1-2 do 25 dni roboczych, zależnie od liczby integracji. Czas liczymy od przekazania kompletu materiałów, a nie od podpisania umowy. Najdłużej nie trwa technologia, tylko zebranie wiedzy, z której agent ma korzystać, dlatego krok drugi warto zacząć jeszcze przed wyborem narzędzia.',
    },

    {
      typ: 'sekcja',
      naglowek: 'Czy tworzenie agentów AI jest trudne?',
      akapity: [
        'Prostego asystenta w kreatorze bez kodu zrobisz sam, bez programisty. Trudniej robi się wtedy, gdy agent ma działać w systemach firmy i rozmawiać z klientami, bo każdy system to osobne dostępy, testy i obsługa błędów.',
        'Najtrudniejsza część zwykle nie jest techniczna. To spisanie wiedzy, której dotąd nikt nie spisał, i ustalenie granic: co agent robi sam, a co zatwierdza człowiek.',
      ],
      wariant: 'quiet',
      chip: 'UCZCIWIE',
    },

    {
      typ: 'sekcja',
      naglowek: 'Kiedy nie warto tworzyć agenta AI?',
      akapity: [
        'Agent kosztuje więcej niż prostsze narzędzia, bo pracuje w Twoich systemach. Nie buduj go tam, gdzie wystarczy coś mniejszego.',
      ],
      punkty: [
        'Klienci pytają tylko o godziny, cennik i dojazd. Wystarczy chatbot.',
        'Proces idzie zawsze tak samo, krok po kroku. Wystarczy automatyzacja.',
        'Przychodzi kilka zapytań tygodniowo. Odpowiadanie osobiście jest wtedy Twoją przewagą, a nie kosztem.',
        'Wiedza jest tylko w głowach zespołu. Najpierw trzeba ją spisać.',
        'Zadanie jest jednorazowe. Zrób je ręcznie.',
      ],
      wariant: 'quiet',
      chip: 'KIEDY NIE',
    },

    {
      typ: 'naglowek',
      tekst: 'Skąd wziąć agenta AI, jeśli nie chcesz budować sam?',
    },
    {
      typ: 'akapit',
      tekst:
        'Zlecasz budowę. My wdrażamy agentów na czacie, w telefonie i w procesach. Zaczynamy od bezpłatnej rozmowy, około 30 minut, na której badamy potrzeby: co dziś zabiera czas i co agent miałby załatwiać sam.',
    },
    {
      typ: 'akapit',
      tekst:
        'Jeśli chcesz mieć plan na papierze przed decyzją, robimy Sprint Diagnostyczny: 5 dni roboczych, 1490 zł netto, kwota odliczana od wdrożenia. Jeśli wolisz sprawdzić wszystko na jednym procesie, jest pakiet AI Start za 1990 zł netto.',
    },
  ],

  faq: [
    {
      pytanie: 'Jak stworzyć agenta AI?',
      odpowiedz:
        'Wybierz jedno powtarzalne zadanie, spisz wiedzę, z której agent ma korzystać, daj mu dostępy tylko do potrzebnych systemów, ustal, co zatwierdza człowiek, przetestuj na prawdziwych sprawach i dopiero wtedy uruchom. Zbudujesz go w kreatorze bez kodu, na platformie automatyzacji takiej jak n8n albo Make, albo zlecisz budowę.',
    },
    {
      pytanie: 'Ile kosztuje stworzenie agenta AI?',
      odpowiedz:
        'Na zlecenie: agent na czacie do jednego zadania od 1790 zł netto, agent głosowy prosty 2500 zł netto, osobisty asystent AI 4999 zł netto, a agent z integracjami 8000-15000 zł netto na czacie albo 5000-9000 zł netto w telefonie. Przy samodzielnej budowie płacisz swoim czasem oraz za narzędzia i zużycie modelu według cenników dostawców.',
    },
    {
      pytanie: 'Jak zrobić agenta w ChatGPT?',
      odpowiedz:
        'Popularne czaty AI mają kreatory własnych asystentów: wpisujesz instrukcję, dodajesz materiały i asystent odpowiada według nich, bez kodu. To dobry start dla jednej osoby. Taki asystent zwykle zostaje w oknie czatu, więc gdy agent ma rozmawiać z klientami na stronie WWW, odbierać telefon albo zapisywać dane w CRM, potrzebujesz platformy automatyzacji albo budowy na zamówienie.',
    },
    {
      pytanie: 'Czy tworzenie agentów AI jest trudne?',
      odpowiedz:
        'Prostego asystenta w kreatorze bez kodu zrobisz sam. Trudniej jest wtedy, gdy agent ma pracować w systemach firmy, bo każdy system to osobne dostępy, testy i obsługa błędów. Najwięcej pracy zwykle zabiera spisanie wiedzy i ustalenie, co agent robi sam, a co zatwierdza człowiek.',
    },
    {
      pytanie: 'Skąd wziąć agenta AI?',
      odpowiedz:
        'Możesz zbudować go sam w kreatorze bez kodu albo na platformie automatyzacji, albo zlecić budowę. U nas zaczyna się to od bezpłatnej rozmowy, na której badamy potrzeby. Agent na czacie do jednego zadania powstaje w 1-2 dni robocze od przekazania kompletu materiałów.',
    },
    {
      pytanie: 'Czy do stworzenia agenta AI trzeba umieć programować?',
      odpowiedz:
        'Nie zawsze. Kreatory asystentów i platformy automatyzacji działają bez pisania kodu. Programista albo wykonawca przydaje się wtedy, gdy agent ma się łączyć z kilkoma systemami, obsługiwać błędy i pracować bez przerwy z klientami.',
    },
  ],

  queries: [
    'jak stworzyć agenta ai',
    'jak stworzyć własnego agenta ai',
    'jak zbudować agenta ai',
    'jak zrobić agenta ai',
    'tworzenie agentów ai',
    'agent ai jak stworzyć',
    'co to jest agent ai i jak go stworzyć',
    'ile kosztuje stworzenie agenta ai',
  ],

  powiazaneUslugi: [
    {
      etykieta: 'Agenci AI dla firm na czacie, w telefonie i w procesach',
      href: '/uslugi/agenci-ai',
      opis: 'Co robi każdy rodzaj agenta AI, ile kosztuje i od czego zacząć.',
    },
    {
      etykieta: 'Prywatny asystent AI dla prezesa',
      href: '/uslugi/asystent-prezesa',
      opis: 'Agent, który uczy się jednej osoby: 4999 zł netto, budowa 5-10 dni roboczych.',
    },
    {
      etykieta: 'Wdrożenie AI w firmie: etapy, ceny i terminy',
      href: '/uslugi/wdrozenie-ai',
      opis: 'Wszystkie etapy wdrożenia z ceną i czasem każdego z nich.',
    },
    {
      etykieta: 'Chatbot AI dla firm, który odpowiada klientom 24/7',
      href: '/uslugi/chatboty',
      opis: 'Gdy klienci głównie pytają, a agent z integracjami nie jest jeszcze potrzebny.',
    },
    {
      etykieta: 'Automatyzacja procesów w firmie z AI',
      href: '/uslugi/automatyzacje',
      opis: 'Gdy proces idzie zawsze tak samo i wystarczy stały przepływ między systemami.',
    },
    {
      etykieta: 'Audyt AI firmy: mapa oszczędności czasu',
      href: '/uslugi/audyt-ai',
      opis: 'Sprint Diagnostyczny: 5 dni roboczych, 1490 zł netto, raport PDF z mapą procesów.',
    },
  ],

  powiazanePoradniki: [
    {
      etykieta: 'Ile kosztuje agent AI dla firmy? Cennik wdrożenia 2026',
      href: '/poradniki/ile-kosztuje-wdrozenie-ai-agenta-dla-firmy',
      opis: 'Widełki cen, koszty miesięczne i sposób liczenia zwrotu z agenta.',
    },
    {
      etykieta: 'n8n czy Make? Co wybrać do automatyzacji w firmie',
      href: '/poradniki/n8n-czy-make',
      opis: 'Porównanie dwóch platform, na których składa się agentów i automatyzacje.',
    },
    {
      etykieta: 'Jak wybrać agencję AI? 10 pytań, ceny i czerwone flagi',
      href: '/poradniki/jak-wybrac-agencje-ai',
      opis: 'O co zapytać wykonawcę, zanim zlecisz budowę agenta.',
    },
    {
      etykieta: 'Voicebot czy chatbot? Różnice, koszty i co wybrać',
      href: '/poradniki/voicebot-czy-chatbot',
      opis: 'Agent w telefonie czy na czacie: kiedy który ma sens.',
    },
  ],

  powiazaneRealizacje: [
    {
      etykieta: 'Auto-email dla biura obsługi klienta',
      href: '/realizacje/auto-email-bok',
      opis: 'System AI dla biura obsługi klienta Instytutu Kryptografii: około 85% draftów idzie od razu albo po drobnej poprawce, gotowe do jednego kliknięcia. Case study.',
    },
    {
      etykieta: 'Firmowi Agenci AI 24/7',
      href: '/realizacje/agenci-ai-24-7',
      opis: 'Agenci AI na firmowej stronie: znają strukturę firmy i odpowiadają nowym leadom całą dobę, bez nadzoru. Case study: żaden lead nie zostaje bez odpowiedzi.',
    },
  ],
};
