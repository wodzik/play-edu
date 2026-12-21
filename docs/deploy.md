# Publikacja: GitHub Pages

## Jak to działa

Push do `main` uruchamia `.github/workflows/deploy.yml`: `withastro/action` buduje stronę, a `deploy-pages` ją publikuje. `public/CNAME` ustawia domenę `play-edu.pl`.

## Pierwsze uruchomienie

1. Utwórz repozytorium na GitHubie i wypchnij `main`.
2. Settings → Pages → Source: **GitHub Actions**.
3. Bez domeny strona będzie pod `https://<konto>.github.io/<repo>/`, a linki zaczynające się od `/` tam nie zadziałają. Do testów najlepiej od razu podpiąć poddomenę, np. `nowa.play-edu.pl` (tymczasowo wpisaną w `public/CNAME`), albo testować lokalnie przez `npm run preview`.

## Przeniesienie domeny z VPS

1. Sprawdź nową stronę pod adresem testowym (wszystkie podstrony, formularz z prawdziwym kluczem, PDF-y, audio).
2. W DNS domeny `play-edu.pl`:
   - rekordy A dla `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - (opcjonalnie IPv6) AAAA: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`
   - CNAME dla `www`: `<konto>.github.io`
3. Rekordy MX (poczta na `kontakt@play-edu.pl`) zostają bez zmian.
4. W Settings → Pages wpisz domenę `play-edu.pl`, poczekaj na certyfikat i włącz **Enforce HTTPS**.
5. Zweryfikuj domenę w ustawieniach konta GitHub (Settings → Pages → Verified domains), żeby nikt inny nie mógł jej podpiąć.
6. VPS wyłącz dopiero po kilku dniach działania nowej strony. Wcześniej zrób kopię bazy i `sites/default/files`.
