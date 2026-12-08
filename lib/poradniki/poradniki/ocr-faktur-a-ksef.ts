/**
 * PORADNIK: OCR faktur a KSeF, czy OCR jest jeszcze potrzebny (2026-12-08).
 *
 * PO CO: pytanie, czy KSeF zastąpi OCR, nie ma u nas własnej strony, a łapie je
 * strona usługi na dalekich pozycjach.
 * GSC, 28 dni do 7.12.2026 (.seo-przeglad/monitor/2026-12-08-frazy.csv), 0 kliknięć:
 *  - ocr a ksef: 24 wyśw., poz. 29-43, spada (/uslugi/dokumenty-faktury)
 *  - ocr faktur ai: 22 wyśw., poz. 22
 *  - ile kosztuje ocr faktur: 21 wyśw., poz. 10
 *  - system ocr do faktur: 12 wyśw., poz. 55
 *  - jaki ocr do faktur: 10 wyśw., poz. 56
 *  - program ocr do faktur: 10 wyśw., poz. 53
 *  - ksef automatyzacja faktur: 6 wyśw., poz. 56
 * Szczyt Google.pl 8.12.2026 dla frazy ocr a ksef: strony produktów i wpis
 * z pytaniem, czy KSeF zastąpi OCR. Blok Więcej pytań: jakich faktur nie dotyczy
 * KSeF, co to są faktury OCR, czy można wydrukować fakturę z KSeF w PDF.
 * Temat z planu poradników w raporcie .seo-przeglad/raporty/2026-11-23.md
 * (sekcja 5, wiersz OCR faktur i KSeF).
 *
 * UWAGA (naczynia połączone, kanibalizacja): /uslugi/dokumenty-faktury jest
 * w ocenie do ok. 21.12.2026 i rośnie na frazach z dosłownym odczytem
 * automatycznym (poz. 7). Ten poradnik NIE używa tych fraz w tytule, H1 ani
 * w nagłówkach. Dosłowna fraza stoi wyłącznie w etykiecie linku do strony
 * usługi (blok powiazaneUslugi), zgodnie z jej tytułem. Pliku usługi nie dotyka.
 *
 * ŹRÓDŁA FAKTÓW Z SERWISU (zero nowych liczb):
 *  - mechanizm: te same pola z każdego formatu, kategoria kosztu według planu
 *    kont, wątpliwy odczyt do akceptacji człowieka, wpis do arkusza i programu
 *    księgowego, eksport do KSeF jako ostatni krok, dane w Unii Europejskiej:
 *    lib/uslugi/dokumenty-faktury.ts (rozwiazanie, kroki, faq)
 *  - ceny: automatyzacja procesu faktur zwykle 3000-10000 zł netto, Sprint
 *    Diagnostyczny 1490 zł netto i 5 dni roboczych z raportem PDF, odliczany
 *    w całości od wdrożenia, opieka 99-599 zł netto miesięcznie albo 0 zł przy
 *    przekazaniu infrastruktury, 350 zł netto za godzinę poza wdrożeniem, dwie
 *    rundy poprawek w cenie: lib/uslugi/dokumenty-faktury.ts (ramaCeny, faq)
 *  - narzędzie zestawiające faktury z KSeF z wyciągiem z banku, opisane
 *    bezosobowo (mamy w portfolio zbudowane): lib/produkty/ksef-i-bank-rozliczenia.ts
 *  - zysk biura rachunkowego (te same dokumenty u wielu klientów):
 *    lib/uslugi/dokumenty-faktury.ts (problem, sekcja o biurze rachunkowym)
 *
 * ŹRÓDŁA FAKTÓW ZEWNĘTRZNYCH (Ministerstwo Finansów, odczyt 2026-12-08).
 * Pakiet .seo-przeglad/pakiety/faktury.md zakazuje dat i progów KSeF bez
 * odczytu u źródła z zapisaną datą sprawdzenia. Odczyt wykonany, data wyżej.
 *  A. https://ksef.podatki.gov.pl/ : KSeF to platforma do wystawiania,
 *     przesyłania, otrzymywania i przechowywania faktur.
 *  B. https://ksef.podatki.gov.pl/pytania-i-odpowiedzi-ksef-20/ , pytania:
 *     - Od kiedy trzeba wystawiać faktury w KSeF: od 1 lutego 2026 r. firmy ze
 *       sprzedażą powyżej 200 mln zł z VAT w 2024 r., od 1 kwietnia 2026 r.
 *       pozostali. Do 31 grudnia 2026 r. można wystawiać poza KSeF, jeśli suma
 *       sprzedaży z VAT na takich fakturach nie przekroczy w miesiącu 10 000 zł.
 *     - Do kiedy paragony fiskalne z NIP: do 31 grudnia 2026 r. faktury z kas
 *       rejestrujących, w tym paragony z NIP do 450 zł, bez obowiązku KSeF.
 *     - Czy faktury od zagranicznych dostawców trzeba raportować do KSeF: nie,
 *       KSeF nie służy do raportowania zakupów od zagranicznych dostawców.
 *     - Kiedy podmiot zagraniczny nie będzie objęty obowiązkiem: gdy nie ma
 *       w Polsce siedziby ani stałego miejsca prowadzenia działalności (może
 *       korzystać dobrowolnie, stąd w tabeli sformułowanie Zwykle nie).
 *     - Wystawienie faktury dla osoby fizycznej: wystawianie w KSeF faktur na
 *       rzecz konsumentów nie jest obowiązkowe.
 *     - Bilety jednorazowe będące fakturami uproszczonymi: bez obowiązku KSeF.
 *     - Nota księgowa: KSeF ich nie likwiduje, nie będą wystawiane w KSeF.
 *     - Załączniki: tylko XML, nie można dołączyć PDF ani Worda.
 *     - Czy fakturę z KSeF można wydrukować jako PDF: tak, faktura to plik XML,
 *       poza KSeF może być w PDF, opatrzona kodem QR z numerem KSeF.
 *     - Numer KSeF w płatności: od 1 stycznia 2027 r. przy płatności za
 *       e-fakturę na rzecz czynnego podatnika VAT (art. 108g ustawy o VAT),
 *       odroczenie nie jest planowane.
 *  C. https://ksef.podatki.gov.pl/informacje-ogolne-ksef-20/ : KSeF obowiązkowy
 *     od 1 lutego 2026 r.
 * NIE POTWIERDZONE u źródła, więc ŚWIADOMIE POMINIĘTE: od kiedy każdy nabywca
 * musi odbierać faktury w KSeF, co dokładnie zmienia się po 31 grudnia 2026 r.
 * (strona podaje tylko, do kiedy działają ułatwienia), faktury pro forma,
 * faktury VAT RR. Żadnych procentów skuteczności odczytu (decyzja z pakietu).
 * Bezpłatna rozmowa opisana wyłącznie jako badanie potrzeb (decyzja Pawła).
 * Cudzych programów nie oceniamy z nazwy: pytanie, jaki OCR wybrać, dostaje
 * kryteria wyboru.
 */
import type { Poradnik } from '../types';

export const ocrFakturAKsef: Poradnik = {
  slug: 'ocr-faktur-a-ksef',
  tytul: 'OCR faktur a KSeF: czy OCR jest jeszcze potrzebny?',

  lead:
    'KSeF nie zastępuje OCR w całości. Faktury wystawione w KSeF przychodzą jako plik XML z gotowymi danymi, więc nie trzeba ich odczytywać. OCR faktur nadal jest potrzebny do dokumentów, które przez KSeF nie przechodzą: faktur od zagranicznych dostawców, paragonów, biletów, not księgowych, umów i starszych faktur w papierze albo PDF. Najwygodniej spiąć oba źródła w jeden obieg.',

  /* 40 znaków + sufiks marki z layoutu (" · SimpleFast.ai") = 55. */
  metaTitle: 'OCR a KSeF: czy KSeF zastąpi OCR faktur?',
  metaDescription:
    'KSeF nie zastąpi OCR w całości. Faktury z KSeF to gotowe dane, ale faktury zagraniczne, paragony, noty i skany nadal trzeba odczytać. Zasady, obieg i ceny.',

  data: '2026-12-08',
  dataAktualizacji: '2026-12-08',
  kategoria: 'Automatyzacja',
  tagi: [
    'OCR a KSeF',
    'OCR faktur',
    'KSeF',
    'obieg faktur',
    'odczyt dokumentów',
  ],

  tresc: [
    {
      typ: 'naglowek',
      tekst: 'Czym jest OCR faktur, a czym KSeF?',
    },
    {
      typ: 'akapit',
      tekst:
        'OCR faktur to odczyt danych z dokumentu, który jest obrazem: skanem, PDF-em albo zdjęciem z telefonu. Program rozpoznaje tekst i wyciąga z niego sprzedawcę, NIP, numer dokumentu, daty i kwoty.',
    },
    {
      typ: 'akapit',
      tekst:
        'KSeF, czyli Krajowy System e-Faktur, to państwowa platforma do wystawiania, przesyłania, otrzymywania i przechowywania faktur. Faktura w KSeF nie jest obrazem. To plik XML, w którym każda dana ma swoje pole.',
    },

    {
      typ: 'naglowek',
      tekst: 'Czy KSeF zastąpi OCR?',
    },
    {
      typ: 'akapit',
      tekst:
        'Nie w całości. KSeF zastępuje OCR tylko przy fakturach, które przez niego przechodzą. Taka faktura przychodzi z gotowymi danymi, więc nie ma w niej czego rozpoznawać.',
    },
    {
      typ: 'akapit',
      tekst:
        'OCR zostaje potrzebny wszędzie tam, gdzie dokument nadal jest papierem, skanem, PDF-em albo zdjęciem. W zwykłej firmie takich dokumentów jest sporo. Tabela pokazuje, co którędy przychodzi.',
    },
    {
      typ: 'tabela',
      naglowki: ['Dokument', 'Czy przychodzi przez KSeF', 'Czy potrzebny OCR'],
      wiersze: [
        [
          'Faktura od polskiej firmy objętej obowiązkiem KSeF',
          'Tak, jako plik XML',
          'Nie, dane są gotowe',
        ],
        [
          'Faktura od zagranicznego dostawcy',
          'Zwykle nie',
          'Tak',
        ],
        [
          'Paragon z NIP do 450 zł i faktura z kasy rejestrującej',
          'Do 31 grudnia 2026 r. bez obowiązku KSeF',
          'Tak',
        ],
        [
          'Faktura od sprzedawcy, który korzysta z ułatwienia do 10 000 zł miesięcznie',
          'Do 31 grudnia 2026 r. może być wystawiona poza KSeF',
          'Tak, gdy przyszła w papierze albo PDF',
        ],
        [
          'Bilet jednorazowy będący fakturą uproszczoną',
          'Bez obowiązku KSeF',
          'Tak',
        ],
        [
          'Nota księgowa',
          'Nie',
          'Tak',
        ],
        [
          'Umowa, potwierdzenie przelewu, zwykły paragon',
          'Nie, to nie są faktury',
          'Tak',
        ],
        [
          'Starsza faktura w papierze albo PDF',
          'Nie',
          'Tak',
        ],
      ],
      wKarcie: true,
      podpis:
        'OCR a KSeF: które dokumenty przychodzą przez KSeF, a które nadal trzeba odczytać. Zasady według pytań i odpowiedzi Ministerstwa Finansów, stan na 8 grudnia 2026 r.',
    },
    {
      typ: 'akapit',
      tekst:
        'Wniosek jest prosty: KSeF zmniejsza liczbę dokumentów do odczytania, ale jej nie zeruje. Im więcej masz zakupów za granicą, paragonów i dokumentów innych niż faktury, tym więcej pracy zostaje dla OCR.',
    },

    {
      typ: 'sekcja',
      naglowek: 'Od kiedy KSeF jest obowiązkowy?',
      akapity: [
        'Według Ministerstwa Finansów obowiązek wystawiania faktur w KSeF wszedł etapami: od 1 lutego 2026 r. dla firm, które w 2024 r. miały sprzedaż powyżej 200 mln zł z VAT, a od 1 kwietnia 2026 r. dla pozostałych.',
        'Do 31 grudnia 2026 r. działają dwa ułatwienia. Poza KSeF można wystawiać faktury, jeśli ich suma z VAT nie przekracza w danym miesiącu 10 000 zł. Bez obowiązku KSeF zostają też faktury z kas rejestrujących, w tym paragony z NIP do 450 zł.',
        'To jest poradnik, a nie porada podatkowa. O obowiązkach Twojej firmy rozstrzygają przepisy i Twój księgowy, a aktualne terminy sprawdzisz na stronie ksef.podatki.gov.pl.',
      ],
      wariant: 'quiet',
      chip: 'TERMINY',
    },

    {
      typ: 'naglowek',
      tekst: 'Jakie dokumenty nadal trafiają do firmy poza KSeF?',
    },
    {
      typ: 'akapit',
      tekst:
        'Więcej, niż się wydaje. KSeF obsługuje faktury wystawione w systemie. Wszystko inne przychodzi po staremu: mailem, w PDF, na zdjęciu albo na papierze.',
    },
    {
      typ: 'lista',
      punkty: [
        'Faktury od zagranicznych dostawców, na przykład za oprogramowanie, reklamę albo towar z importu. Ministerstwo Finansów wyjaśnia, że KSeF nie służy do raportowania zakupów od zagranicznych dostawców.',
        'Paragony i bilety. Faktury z kas rejestrujących i paragony z NIP do 450 zł są bez obowiązku KSeF do 31 grudnia 2026 r. Bilety jednorazowe, które są fakturami uproszczonymi, też nie muszą być wystawiane w KSeF.',
        'Noty księgowe. KSeF ich nie likwiduje, ale nie wystawia się ich w systemie.',
        'Dokumenty, które nie są fakturami: umowy, potwierdzenia przelewów, zamówienia, protokoły.',
        'Załączniki w PDF. Do faktury w KSeF można dołączyć tylko załącznik w formacie XML, więc skany i pliki PDF krążą osobno.',
        'Archiwum, czyli starsze faktury w papierze i PDF, do których wracasz przy kontroli, reklamacji albo analizie kosztów.',
      ],
    },

    {
      typ: 'naglowek',
      tekst: 'Czy faktury z KSeF trzeba jeszcze odczytywać?',
    },
    {
      typ: 'akapit',
      tekst:
        'Nie. Faktura z KSeF to plik XML, więc program księgowy albo automat pobiera z niej dane wprost, bez rozpoznawania obrazu. Odpada odczyt, ale reszta pracy zostaje.',
    },
    {
      typ: 'lista',
      punkty: [
        'Przypisanie kosztu do kategorii według Twojego planu kont.',
        'Akceptacja, czyli potwierdzenie, że faktura dotyczy realnego zamówienia.',
        'Wpis do arkusza i programu księgowego.',
        'Sprawdzenie, czy faktura została opłacona.',
      ],
    },
    {
      typ: 'akapit',
      tekst:
        'Od 1 stycznia 2027 r. dochodzi jeszcze jedno. Według Ministerstwa Finansów, płacąc za e-fakturę innemu czynnemu podatnikowi VAT, podajesz w płatności numer KSeF albo identyfikator zbiorczy, a odroczenie tego obowiązku nie jest planowane. Numer KSeF musi więc iść za fakturą przez cały obieg, aż do przelewu.',
    },

    {
      typ: 'naglowek',
      tekst: 'Jak OCR i KSeF działają razem w jednym obiegu?',
    },
    {
      typ: 'akapit',
      tekst:
        'Najwygodniej jest wtedy, gdy oba źródła wpadają do tego samego obiegu. Nie prowadzisz wtedy dwóch osobnych procedur: jednej dla faktur z KSeF i drugiej dla papieru.',
    },
    {
      typ: 'kroki',
      wariant: 'os',
      kroki: [
        {
          tytul: 'Dokument wchodzi jednym z dwóch wejść',
          opis: 'Faktura z KSeF przychodzi jako gotowe dane w pliku XML. Skan, PDF albo zdjęcie z telefonu trafia do odczytu OCR.',
        },
        {
          tytul: 'Z obu wejść wychodzą te same pola',
          opis: 'Sprzedawca, NIP, numer dokumentu, daty oraz kwoty netto, VAT i brutto. Niezależnie od tego, którędy dokument przyszedł.',
        },
        {
          tytul: 'Koszt dostaje kategorię',
          opis: 'Według planu kont ustawionego pod Twoją firmę i sprawdzonego na Twoich realnych fakturach.',
        },
        {
          tytul: 'Wątpliwy dokument czeka na człowieka',
          opis: 'Słaby skan albo nietypowa faktura trafia do akceptacji, zamiast wejść do księgowości w ciemno.',
        },
        {
          tytul: 'Wpis do arkusza i programu księgowego',
          opis: 'Dane wpisane raz trafiają wszędzie, gdzie mają być. Nikt nie przenosi kwot z jednego okna do drugiego.',
        },
        {
          tytul: 'Rozliczenie płatności',
          opis: 'Mamy w portfolio zbudowane narzędzie, które zestawia faktury z KSeF z wyciągiem z banku i pokazuje, które są już opłacone.',
        },
      ],
    },
    {
      typ: 'akapit',
      tekst:
        'W naszych wdrożeniach KSeF nie jest osobnym projektem, tylko ostatnim krokiem tego samego automatu: odczyt, kategoria kosztu, księgowość, eksport. Obieg układamy raz, a potem działa miesiąc po miesiącu.',
    },

    {
      typ: 'sekcja',
      naglowek: 'Czy OCR faktur się myli?',
      akapity: [
        'Tak, każdy odczyt może się pomylić, zwłaszcza na słabym zdjęciu albo przy nietypowej fakturze. Dlatego ważniejsze od obietnic jest to, co system robi, gdy nie jest pewny.',
        'U nas zasada jest prosta: automat nie wpisuje danych w ciemno. Typowe faktury idą same. Te, których nie jest pewny, odkłada na bok i pokazuje człowiekowi do zatwierdzenia.',
      ],
      punkty: [
        'Ty decydujesz, co automat robi sam, a co tylko podsuwa do akceptacji.',
        'Słaby skan trafia do akceptacji człowieka, a nie do księgowości.',
        'Reguły ustawiamy na Twoich realnych fakturach, nie na przykładach z instrukcji.',
        'W ramach opieki pilnujemy dokładności odczytu i dokładamy reguły dla nowych typów dokumentów.',
      ],
      wariant: 'quiet',
      chip: 'UCZCIWIE',
    },

    {
      typ: 'naglowek',
      tekst: 'Czym OCR faktur z AI różni się od zwykłego OCR?',
    },
    {
      typ: 'akapit',
      tekst:
        'Zwykły OCR zamienia obraz na tekst. Dostajesz litery i cyfry, ale to Ty musisz wiedzieć, która liczba jest kwotą netto, a która numerem NIP. OCR z AI idzie krok dalej: rozumie układ dokumentu i sam przypisuje wartości do pól, także wtedy, gdy faktura wygląda inaczej niż poprzednia.',
    },
    {
      typ: 'akapit',
      tekst:
        'Dla Ciebie różnica jest praktyczna. Zamiast tekstu do przeklejania dostajesz wypełniony wiersz w arkuszu albo gotowy wpis w programie księgowym.',
    },

    {
      typ: 'naglowek',
      tekst: 'Jaki OCR do faktur wybrać?',
    },
    {
      typ: 'akapit',
      tekst:
        'Nie polecamy tu programów z nazwy, bo dobry wybór zależy od tego, jak wygląda Twój obieg dokumentów. Zamiast tego sprawdź każdy program albo system OCR do faktur tymi pytaniami.',
    },
    {
      typ: 'lista',
      punkty: [
        'Czy czyta skan, PDF i zdjęcie z telefonu, czy tylko czyste pliki?',
        'Czy wyciąga komplet pól: sprzedawcę, NIP, numer dokumentu, daty oraz kwoty netto, VAT i brutto?',
        'Co robi z odczytem, którego nie jest pewny? Dobrze, gdy odkłada go do akceptacji człowieka.',
        'Czy przypisuje koszt do kategorii według Twojego planu kont?',
        'Czy wpisuje dane tam, gdzie pracujesz, czyli do Twojego arkusza i programu księgowego?',
        'Czy obsługuje w jednym miejscu dokumenty z KSeF i dokumenty spoza KSeF?',
        'Gdzie są przetwarzane dane z faktur? My przetwarzamy je w Unii Europejskiej.',
        'Kto jest właścicielem rozwiązania po wdrożeniu i ile kosztuje utrzymanie?',
      ],
    },
    {
      typ: 'akapit',
      tekst:
        'Gotowy moduł OCR w programie księgowym zwykle wystarczy, gdy dokumenty są typowe i jest ich niewiele. Automat szyty pod firmę ma sens, gdy dokumentów jest dużo, przychodzą wieloma drogami albo mają trafiać do kilku systemów naraz.',
    },

    {
      typ: 'sekcja',
      naglowek: 'Co OCR i KSeF oznaczają dla biura rachunkowego?',
      akapity: [
        'Biuro rachunkowe czuje tę zmianę najmocniej, bo dostaje dokumenty od wielu klientów naraz. Faktury z KSeF przychodzą jako dane, ale klienci nadal przynoszą paragony, faktury zagraniczne i zdjęcia robione telefonem.',
        'Dlatego automatyzacja w biurze rachunkowym daje najjaśniejszy zysk: te same dokumenty, miesiąc po miesiącu, u wielu klientów naraz. Automat ustawiony raz rozszerzamy potem na kolejnych klientów biura.',
      ],
      wariant: 'quiet',
      chip: 'BIURA',
    },

    {
      typ: 'naglowek',
      tekst: 'Ile kosztuje OCR faktur?',
    },
    {
      typ: 'akapit',
      tekst:
        'U nas automatyzacja procesu faktur kosztuje zwykle 3000-10000 zł netto. Sam odczyt dokumentów do arkusza to inna półka niż pełny obieg z księgowością i KSeF dla wielu klientów biura rachunkowego, dlatego widełki są szerokie.',
    },
    {
      typ: 'tabela',
      naglowki: ['Etap', 'Cena', 'Co dostajesz'],
      wiersze: [
        [
          'Sprint Diagnostyczny',
          '1490 zł netto',
          '5 dni roboczych, raport PDF z mapą procesów, kwota odliczana w całości od wdrożenia',
        ],
        [
          'Automatyzacja procesu faktur',
          'zwykle 3000-10000 zł netto',
          'zależnie od liczby integracji: arkusz, program księgowy, KSeF',
        ],
        [
          'Opieka po wdrożeniu',
          '99-599 zł netto miesięcznie albo 0 zł',
          '0 zł przy przekazaniu infrastruktury Tobie',
        ],
      ],
      wKarcie: true,
      podpis:
        'Ile kosztuje OCR faktur z wpisem do arkusza i księgowości. Ceny netto.',
    },
    {
      typ: 'akapit',
      tekst:
        'Po wdrożeniu wybierasz jeden z dwóch modeli. Przejmujesz infrastrukturę i płacisz 0 zł abonamentu albo zostawiasz projekt u nas pod opieką za 99-599 zł netto miesięcznie. Dwie rundy poprawek są w cenie wdrożenia, a praca poza wdrożeniem kosztuje 350 zł netto za godzinę.',
    },

    {
      typ: 'sekcja',
      naglowek: 'Od czego zacząć?',
      akapity: [
        'Zanim cokolwiek zamówisz, weź dokumenty z jednego miesiąca i podziel je na dwie kupki: te, które przyszły przez KSeF, i te, które przyszły inną drogą. Druga kupka pokaże Ci, ile pracy zostaje dla OCR.',
        'Pracę zaczynamy od Sprintu Diagnostycznego: 5 dni roboczych, 1490 zł netto, raport PDF z mapą procesów. Kwotę odliczamy w całości od wdrożenia.',
      ],
      punkty: [
        'Spisz, którędy dokumenty dziś do Ciebie trafiają: KSeF, mail, papier, zdjęcia od pracowników.',
        'Sprawdź, ile z nich ktoś przepisuje ręcznie i gdzie najczęściej wracają błędy.',
        'Ustal, dokąd dane mają trafiać: arkusz, program księgowy, zestawienie płatności.',
        'Umów bezpłatną rozmowę. Badamy na niej potrzeby: jakie dokumenty do Ciebie trafiają i co automat miałby z nimi robić.',
      ],
      wariant: 'quiet',
      chip: 'START',
    },
  ],

  faq: [
    {
      pytanie: 'Czy KSeF zastąpi OCR?',
      odpowiedz:
        'Nie w całości. KSeF zastępuje OCR tylko przy fakturach, które przez niego przechodzą, bo przychodzą one jako plik XML z gotowymi danymi. OCR nadal jest potrzebny do faktur od zagranicznych dostawców, paragonów, biletów, not księgowych, umów i starszych dokumentów w papierze albo PDF.',
    },
    {
      pytanie: 'Czy faktury z KSeF trzeba odczytywać OCR-em?',
      odpowiedz:
        'Nie. Faktura w KSeF jest plikiem XML, więc dane pobiera się z niej wprost, bez rozpoznawania obrazu. Zostaje natomiast przypisanie kosztu do kategorii, akceptacja, wpis do księgowości i sprawdzenie płatności.',
    },
    {
      pytanie: 'Jakich faktur nie dotyczy KSeF?',
      odpowiedz:
        'Według wyjaśnień Ministerstwa Finansów KSeF nie służy do raportowania zakupów od zagranicznych dostawców, a wystawianie w nim faktur dla konsumentów nie jest obowiązkowe. Bez obowiązku KSeF są bilety jednorazowe będące fakturami uproszczonymi, a do 31 grudnia 2026 r. także faktury z kas rejestrujących i paragony z NIP do 450 zł. Not księgowych nie wystawia się w KSeF. Aktualną listę sprawdzisz na stronie ksef.podatki.gov.pl.',
    },
    {
      pytanie: 'Co to są faktury OCR?',
      odpowiedz:
        'To potoczna nazwa faktur, z których dane odczytał program OCR, czyli optyczne rozpoznawanie znaków. OCR nie jest rodzajem faktury, tylko sposobem odczytania dokumentu, który jest obrazem: skanem, PDF-em albo zdjęciem.',
    },
    {
      pytanie: 'Czy fakturę z KSeF można wydrukować jako PDF?',
      odpowiedz:
        'Tak. Faktura wystawiona w KSeF jest plikiem XML, ale można jej użyć poza systemem w innym formacie, na przykład PDF. Ministerstwo Finansów wskazuje, że taką fakturę trzeba opatrzyć kodem QR z numerem KSeF, który pozwala sprawdzić ją w systemie.',
    },
    {
      pytanie: 'Ile kosztuje OCR faktur?',
      odpowiedz:
        'U nas automatyzacja procesu faktur kosztuje zwykle 3000-10000 zł netto, zależnie od liczby integracji. Pracę zaczynamy od Sprintu Diagnostycznego za 1490 zł netto, odliczanego w całości od wdrożenia. Opieka po wdrożeniu to 99-599 zł netto miesięcznie albo 0 zł przy przekazaniu infrastruktury.',
    },
  ],

  queries: [
    'ocr a ksef',
    'czy ksef zastąpi ocr',
    'ocr faktur ksef',
    'ocr faktur ai',
    'jaki ocr do faktur',
    'program ocr do faktur',
    'system ocr do faktur',
    'ile kosztuje ocr faktur',
    'ksef automatyzacja faktur',
  ],

  powiazaneUslugi: [
    {
      etykieta: 'Automatyczny odczyt faktur: OCR z AI i KSeF',
      href: '/uslugi/dokumenty-faktury',
      opis: 'Skan, PDF i zdjęcie trafiają do arkusza i księgowości. Wdrożenie zwykle 3000-10000 zł netto.',
    },
    {
      etykieta: 'Automatyzacja procesów w firmie z AI',
      href: '/uslugi/automatyzacje',
      opis: 'Dane przechodzą między systemami bez przepisywania. Pierwszy proces na próbę za 1990 zł netto.',
    },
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
  ],

  powiazaneNarzedzia: [
    {
      etykieta: 'Kalkulator oszczędności z automatyzacji',
      href: '/narzedzia#kalkulator-oszczednosci',
      opis: 'Policz, ile złotych rocznie kosztuje Cię ręczne przepisywanie faktur do arkusza i księgowości.',
    },
  ],

  powiazanePoradniki: [
    {
      etykieta: 'AI w biurze rachunkowym: które procesy zautomatyzować najpierw',
      href: '/poradniki/ai-w-biurze-rachunkowym-jakie-procesy-zautomatyzowac',
      opis: '12 procesów od najszybszego zwrotu: odczyt faktur, segregacja maili, przypomnienia o dokumentach.',
    },
    {
      etykieta: 'Ile kosztuje automatyzacja AI w firmie',
      href: '/poradniki/ile-kosztuje-automatyzacja-ai-w-firmie',
      opis: 'Realne widełki wdrożeń automatyzacji i to, od czego zależy cena.',
    },
    {
      etykieta: 'n8n czy Make? Co wybrać do automatyzacji w firmie',
      href: '/poradniki/n8n-czy-make',
      opis: 'Porównanie dwóch narzędzi do automatyzacji i wskazówki, kiedy które wybrać.',
    },
  ],
};
