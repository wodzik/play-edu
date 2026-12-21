# Migracja z Drupala (2026-12-21)

Źródło: produkcyjna strona play-edu.pl (Drupal 11 + Droopler) oraz lokalna kopia `../nowa_strona/play-edu/web/sites/default/files`.

## Przeniesione

- Wszystkie podstrony z menu, z tekstami 1:1 (poprawione tylko myślniki i drobna interpunkcja).
- Zdjęcia: oryginały zmniejszone do 1600–2000 px, PNG bez przezroczystości zamienione na JPG (z 404 MB do ok. 42 MB w repo).
- 10 PDF-ów z Inspiracji (`public/materialy/`), nagranie „Posłuchaj o Play Edu” (`public/audio/`).
- 63 zdjęcia galerii i 10 certyfikatów, z opisami z Drupala.
- Kolory z logo i favicon.

## Mapowanie adresów

Adresy podstron bez zmian. Przekierowania: `/start` → `/`, `/skontaktuj-sie-z-nami` → `/skontaktuj-sie-ze-mna`. Zmieniły się adresy PDF-ów (z `/sites/default/files/documents/2026-04/…` na `/materialy/…`): jeśli były gdzieś udostępniane, trzeba dodać przekierowania.

## Nowe elementy

- Hero z animowanym tytułem i własnym odtwarzaczem audio.
- Robot na kratownicy prowadzący przez stronę główną (patrz `animacje.md`).
- Na „Poznajmy się” krótki blok „Metoda, która rośnie razem z dzieckiem” z 4 etapami (podsumowanie istniejących sekcji): do akceptacji przez klientkę.
- Stopka z wezwaniem do kontaktu i strona 404.
- Animowana Ada Pixel (SVG) wychylająca się zza krawędzi ekranu na stronie /ada-pixel, z dymkami: „Cześć! Jestem Ada Pixel.”, „Lubię porządek i precyzyjne instrukcje.”, „Pomożesz mi ułożyć algorytm?”, „Razem tropimy bugi!”.

## Do zrobienia

- [x] Klucz Web3Forms w `src/data/site.ts` (`formularz.md`).
- [ ] Testowa wiadomość z formularza po publikacji.
- [x] Repozytorium na GitHubie (publiczne, historia bez metadanych zdjęć) i włączone Pages.
- [ ] Akceptacja klientki: wygląd animowanej Ady i teksty jej dymków, blok etapów na „Poznajmy się”, opisy (`alt`) zdjęć w galerii (część jest ogólna, np. „roboty edukacyjne”).
- [ ] Informacja o przetwarzaniu danych przy formularzu: stara strona jej nie miała, warto dodać tekst od klientki.
- [ ] Przełączenie DNS w panelu MyDevil (`deploy.md`) i wyłączenie strony na Drupalu. Konto MyDevil zostaje (poczta).
