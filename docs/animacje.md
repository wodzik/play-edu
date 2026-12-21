# Animacje przewijania

Wszystko jest w `src/scripts/motion.ts` (GSAP + ScrollTrigger + MotionPathPlugin, płynne przewijanie Lenis). Skrypt ładuje się na każdej stronie z `Layout.astro`. Efekty włączają się przez atrybuty w HTML, więc nowa sekcja dostaje animację bez zmian w skrypcie.

## Atrybuty

- `data-tiles` (dodaje `TileImage`): zdjęcie odsłania się kafelek po kafelku w losowej kolejności, jak pola kratownicy.
- `data-parallax` (w `TileImage` z ustawionym `ratio`): zdjęcie przesuwa się w ramce wolniej niż strona.
- `data-reveal`: dzieci elementu wjeżdżają z dołu (bloki tekstu).
- `data-stagger`: elementy listy wskakują po kolei (karty, PDF-y, pakiety).
- `data-hero-title` / `data-hero-lead` / `data-hero-extra` / `data-hero-dot`: sekwencja wejścia nagłówka. Na stronie głównej litery „Play Edu” są w `<span class="ch">` i wskakują jak klocki.
- `data-shelf` + `data-shelf-track` (`ProductShelf`): przypięta półka przewijana w poziomie, od 1000 px szerokości.
- `data-peek` (Ada Pixel): pacynka wychyla się zza krawędzi ramki.

## Robot na kratownicy (strona główna)

`RobotTrack.astro` rysuje pod treścią warstwę SVG z robotem. `motion.ts → robotTrack()`:

1. Zbiera znaczniki `<Waypoint side="left|right" />` postawione między sekcjami.
2. Buduje trasę pod kątem prostym: w dół wzdłuż marginesu, a w przerwie między sekcjami (przy znaczniku) w bok. Punkty są przyciągane do linii kratki tła.
3. Przy przewijaniu robot jedzie po trasie i rysuje za sobą linię, a panel „Program robota” podświetla aktualną komendę (↓ → ← ↑).

Działa od 1360 px szerokości, bo węższe marginesy nie mieszczą trasy obok treści. Po zmianie kolejności sekcji na stronie głównej przestaw znaczniki tak, żeby strony naprzemiennie się zmieniały (`left`, `right`, `left`…).

## Ada Pixel zza krawędzi ekranu (strona /ada-pixel)

`AdaSvg.astro` to Ada narysowana w SVG na podstawie zdjęć pacynki: brzoskwiniowa buzia, koralowe włosy, kitka z zieloną gumką, zielona sukienka. Części mają klasy (`.ada-eyes`, `.ada-arm-l`, `.ada-tuft`), więc da się je animować osobno.

`AdaGuide.astro` + `motion.ts → adaGuide()`:

1. Znaczniki `<AdaSpot side="left|right" say="…" />` stoją w treści strony. Kiedy znacznik dojdzie do 70% wysokości ekranu, Ada chowa się, przechodzi na wskazaną krawędź, wychyla się, macha i mówi tekst z `say`.
2. Cały czas mruga i kiwa kitką. Po kliknięciu podskakuje i macha.
3. Przy stopce się chowa. `side="hide"` chowa ją w dowolnym miejscu.
4. Na telefonie (poniżej 700 px) nie ma dymka, bo zasłaniałby tekst.

Ada nie ma treści dla czytników ekranu (`aria-hidden`): to dekoracja, a teksty dymków nie niosą informacji, której nie ma na stronie.

## Zasady

- Treść musi być widoczna bez JS: stan początkowy animacji ustawia tylko skrypt (`gsap.from`), a maski kafelków pokazują się wyłącznie z klasą `.js-motion`.
- Po zmianach sprawdź stronę z włączonym „Reduce motion” w systemie: wszystko powinno być od razu widoczne.
