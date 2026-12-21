# AGENTS.md

Strona play-edu.pl: statyczne Astro na GitHub Pages. Właścicielka treści (Lucyna) zgłasza zmiany, a my wprowadzamy je przez Claude Code. Każde zadanie to zwykle drobna edycja treści, więc trzymaj się istniejących wzorców i nie przebudowuj struktury.

## Gdzie co jest

- Teksty sekcji: bezpośrednio w `src/pages/*.astro` (jedna strona = jeden plik, adres = nazwa pliku).
- Dane wspólne: `src/data/` (`site.ts`: kontakt, menu, social media, klucz formularza; `products.ts`, `downloads.ts`, `gallery.ts`).
- Zdjęcia: `src/assets/img/<strona>/`, importowane w stronie i wstawiane przez `TileImage` / `Feature`. Astro samo robi wersje WebP.
- Pliki do pobrania i audio: `public/materialy/`, `public/audio/` (serwowane bez zmian).
- Przepisy na typowe zmiany: `docs/edycja-tresci.md`. Przeczytaj go przed każdą zmianą treści.
- Animacje: `src/scripts/motion.ts`, opis w `docs/animacje.md`. Czytaj przed zmianą układu strony głównej (trasa robota zależy od znaczników `<Waypoint>`).

## Zasady treści

- Tekst klientki przenosimy dosłownie. Poprawiamy tylko literówki i interpunkcję; zmiana sensu wymaga jej zgody.
- Język polski, zwracamy się do czytelnika na „Ty”. Myślnik między frazami zastępuj dwukropkiem albo przecinkiem, tak jak w reszcie strony.
- Każde zdjęcie ma `alt` opisujący, co na nim widać. Nazwy plików: małe litery, bez polskich znaków, słowa łączone `-`.
- Nowe zdjęcia przed dodaniem zmniejsz do maks. 2000 px dłuższego boku: `sips -Z 2000 plik.jpg` (macOS).
- Stare adresy URL z Drupala muszą działać dalej: nie zmieniaj nazw plików w `src/pages/` bez przekierowania w `astro.config.mjs`.

## Sprawdzenie przed commitem

1. `npm run build` kończy się bez błędów.
2. Zmieniona strona obejrzana w `npm run dev` na szerokości desktopowej i mobilnej (390 px).
3. Commit w formacie `typ: opis` (feat, fix, content, docs, style, chore), maks. 50 znaków w tytule.

Push do `main` publikuje stronę automatycznie (`.github/workflows/deploy.yml`), więc pushuj dopiero po sprawdzeniu.
