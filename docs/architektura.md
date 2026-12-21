# Architektura

## Dlaczego Astro i GitHub Pages

- Strona jest wizytówką z treściami, które zmieniają się kilka razy w roku. Drupal (baza, PHP, aktualizacje bezpieczeństwa, VPS) był za ciężki do tego zadania.
- Astro generuje czysty HTML. Komponenty (`Feature`, `TileImage`, `Downloads`…) usuwają kopiowanie nagłówka i stopki między stronami, a `astro:assets` robi responsywne WebP ze zdjęć w repo.
- GitHub Pages: darmowy hosting z HTTPS i deployem z `main`. Formularz obsługuje Web3Forms (patrz `formularz.md`), więc PHP nie jest potrzebny.
- CMS nie jest potrzebny: zmiany robimy przez Claude Code na prośbę klientki, a historia zmian zostaje w gicie.

## Adresy URL

`build.format: 'file'` w `astro.config.mjs` daje pliki `poznajmy-sie.html`, które GitHub Pages serwuje pod `/poznajmy-sie`. Adresy są więc identyczne jak w Drupalu. Stare aliasy (`/start`, `/skontaktuj-sie-z-nami`) to przekierowania w `redirects`.

## Struktura

```
src/
  pages/        jedna strona = jeden plik .astro (+ 404, sitemap.xml)
  layouts/      Layout.astro: <head>, meta/OG, nagłówek, stopka, skrypt animacji
  components/   klocki stron: Feature, TileImage, PageHero, ProductShelf, RobotTrack, ContactForm…
  data/         dane wspólne i listy (kontakt, menu, produkty, PDF-y, galeria)
  assets/img/   zdjęcia źródłowe (przetwarzane przy buildzie)
  scripts/      motion.ts: wszystkie animacje przewijania
  styles/       global.css: tokeny kolorów, typografia, przyciski
public/         pliki serwowane bez zmian: PDF-y, mp3, favicon, CNAME, robots.txt
```

## System wizualny

- Kolory z logo: turkus `#00C2CC`, pomarańcz `#FF8C01`, róż `#FD218B`. Tekst: atrament `#143642`. Do tekstu na białym używamy ciemniejszych odcieni (`--turkus-ciemny`, `--roz-ciemny`), bo jasne nie mają kontrastu.
- Tło całej strony to kratka 48 px, czyli mata do kodowania. Ten sam rozmiar pola (`--cell`) wyznacza trasę robota.
- Fonty (self-hosted przez Fontsource, bez Google Fonts): Nunito (grubości 800–900) do nagłówków: zaokrąglona jak napis w logo i ma pełne polskie znaki (Fredoka nie ma ą, ę, ł, ś, ż, a Baloo 2 klientce nie pasowała); Atkinson Hyperlegible do tekstu, bo jest projektowany pod czytelność.
- Przyciski to kapsuły jak klocki w logo; zdjęcia w zaokrąglonych kafelkach.

## Wydajność i dostępność

- Bez JS strona jest kompletna: animacje tylko dokładają ruch. Przy `prefers-reduced-motion` skrypt nic nie robi.
- Zdjęcia: `loading="lazy"` poza hero, warianty szerokości 480–1600 px.
- Skip link, widoczny focus, `aria-current` w menu, menu mobilne zamykane klawiszem Esc, lightbox galerii na `<dialog>`.
