'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * GlebokoscPrzewijania: mówi Umami, jak głęboko ktoś przewinął stronę.
 *
 * Zdarzenie `przewinieto` z właściwościami:
 *  - procent: 25, 50, 75 albo 100,
 *  - strona: ścieżka (pathname) odsłony, na której próg padł.
 * Każdy próg idzie NAJWYŻEJ RAZ na odsłonę. Zmiana trasy = nowa odsłona,
 * więc progi liczą się od zera (efekt zależy od pathname).
 *
 * JAK LICZYMY: procent = przewinięte piksele / wszystkie piksele do przewinięcia
 * (wysokość dokumentu minus wysokość okna). Na górze 0, na samym dole 100.
 *  - Strona, która mieści się w oknie: nic nie wysyłamy (nie ma czego przewijać).
 *  - Samo wejście na stronę nic nie wysyła: liczymy wyłącznie w odpowiedzi na
 *    zdarzenie `scroll`, a przy pozycji 0 wychodzimy.
 *  - Skok kotwicą albo przywrócona pozycja po „wstecz" też jest przewinięciem:
 *    wyślą się wszystkie progi minięte po drodze, każdy raz.
 *
 * WYDAJNOŚĆ (LCP święte): nasłuch startuje dopiero po `load`, jest pasywny,
 * a odczyt wymiarów idzie raz na klatkę (requestAnimationFrame). Zero bibliotek.
 * Po czwartym progu nasłuch sam się zdejmuje.
 *
 * `window.umami` sprawdzamy przy każdym odczycie, nie przy montażu: skrypt Umami
 * jest `defer` i potrafi dolecieć później, a bloker reklam potrafi go zdjąć
 * w ogóle. Bez obiektu nic nie robimy i progu nie oznaczamy jako wysłany.
 * Całość w try/catch: pomiar nigdy nie może zepsuć strony.
 *
 * Render: null (czysty efekt uboczny), jak ZrodloWejscia obok.
 */
const PROGI = [25, 50, 75, 100] as const;

/** Zapas na ułamki piksela przy samym dole (zoom, paski przeglądarki mobilnej). */
const TOLERANCJA_DOLU_PX = 2;

export function GlebokoscPrzewijania() {
  const pathname = usePathname();

  useEffect(() => {
    const wyslane = new Set<number>();
    let klatka = 0;

    const onScroll = () => {
      if (klatka) return;
      klatka = window.requestAnimationFrame(sprawdz);
    };

    const zdejmij = () => {
      window.removeEventListener('scroll', onScroll);
    };

    function sprawdz() {
      klatka = 0;
      try {
        const umami = window.umami;
        if (!umami) return;

        const doPrzewiniecia = document.documentElement.scrollHeight - window.innerHeight;
        if (doPrzewiniecia <= 0) return; // strona mieści się w oknie

        const y = window.scrollY;
        if (y <= 0) return; // nikt jeszcze nie przewinął

        const procent =
          y >= doPrzewiniecia - TOLERANCJA_DOLU_PX ? 100 : (y / doPrzewiniecia) * 100;

        for (const prog of PROGI) {
          if (procent >= prog && !wyslane.has(prog)) {
            wyslane.add(prog);
            umami.track('przewinieto', { procent: prog, strona: pathname });
          }
        }

        if (wyslane.size === PROGI.length) zdejmij();
      } catch {
        /* pomiar nie może zepsuć przewijania */
      }
    }

    const start = () => {
      window.addEventListener('scroll', onScroll, { passive: true });
    };

    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start, { once: true });

    return () => {
      window.removeEventListener('load', start);
      zdejmij();
      if (klatka) window.cancelAnimationFrame(klatka);
    };
  }, [pathname]);

  return null;
}
