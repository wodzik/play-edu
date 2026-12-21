# Edycja treści: przepisy

Po każdej zmianie: `npm run build`, obejrzyj stronę w `npm run dev`, commit, push do `main`.

## Zmiana tekstu na stronie

Otwórz plik strony w `src/pages/` i znajdź akapit (szukaj fragmentu zdania). Adresy i pliki:

- `/` → `index.astro`
- `/poznajmy-sie` → `poznajmy-sie.astro`
- `/ada-pixel` → `ada-pixel.astro`
- `/bank-pomyslow` (Inspiracje) → `bank-pomyslow.astro`
- `/szkolenie-stacjonarne` → `szkolenie-stacjonarne.astro` (pakiety w tablicy `packages` na górze pliku)
- `/galeria` (W obiektywie) → `galeria.astro`
- `/skontaktuj-sie-ze-mna` → `skontaktuj-sie-ze-mna.astro`

Telefon, e-mail, menu i linki do social mediów są w `src/data/site.ts` i zmieniają się wszędzie naraz.

## Zamiana zdjęcia w sekcji

1. Zmniejsz plik: `sips -Z 2000 nowe.jpg`.
2. Podmień plik w `src/assets/img/<strona>/` pod tą samą nazwą, albo dodaj nowy i zmień ścieżkę w `import` na górze strony.
3. Popraw `alt` przy `<Feature image=… alt="…">`.

## Nowa sekcja „zdjęcie + tekst”

Skopiuj istniejący blok `<Feature>` na tej samej stronie. `flip` przenosi zdjęcie na prawo: zachowuj naprzemienność z sąsiednimi sekcjami. `ratio` (domyślnie `4 / 5`) ustawia proporcje ramki.

## Nowy PDF do pobrania (Inspiracje)

1. Wrzuć plik do `public/materialy/` (nazwa bez polskich znaków, np. `zabawa-w-detektywa.pdf`).
2. Dopisz wiersz `{ title: '…', file: '…' }` w odpowiedniej grupie w `src/data/downloads.ts`.

## Zdjęcie w galerii

1. Zmniejsz do 1600 px: `sips -Z 1600 foto.jpg`, wrzuć do `src/assets/img/galeria/` (certyfikaty: `certyfikaty/`).
2. Dopisz `{ file: 'nazwa.jpg', alt: '…' }` w `src/data/gallery.ts`. Kolejność w tablicy = kolejność na stronie.

Build zatrzyma się z komunikatem „Brak pliku galerii”, jeśli nazwa w danych nie pasuje do pliku.

## Produkt w sklepie (strona główna, półka „Materiały edukacyjne”)

Dopisz obiekt w `src/data/products.ts` (tytuł, opis, zdjęcie, link do Naffy, tekst przycisku). Półka przewija się w poziomie sama, niezależnie od liczby produktów.

## Nagranie „Posłuchaj o Play Edu”

Podmień `public/audio/posluchaj-o-play-edu.mp3` (ta sama nazwa).

## Co mówi animowana Ada (strona /ada-pixel)

Teksty dymków są w atrybutach `say` znaczników `<AdaSpot>` w `src/pages/ada-pixel.astro`. Krótko, maks. ok. 40 znaków. `side` ustawia krawędź ekranu: zmieniaj ją naprzemiennie.

## Nowa podstrona

1. Skopiuj najbliższą podobną stronę z `src/pages/` jako `nowa-nazwa.astro` (nazwa pliku = adres).
2. Ustaw `title` i `description` w `<Layout>`.
3. Dodaj pozycję do `nav` w `src/data/site.ts` i adres do listy w `src/pages/sitemap.xml.ts`.

## Przekierowanie starego adresu

Dopisz parę `'/stary-adres': '/nowy-adres'` w `redirects` w `astro.config.mjs`.
