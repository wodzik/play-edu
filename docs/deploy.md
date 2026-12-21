# Publikacja: GitHub Pages

## Jak to działa

- Repozytorium: https://github.com/wodzik/play-edu (publiczne).
- Push do `main` uruchamia `.github/workflows/deploy.yml`: `withastro/action` buduje stronę, `deploy-pages` publikuje.
- Adres Pages bez domeny: https://wodzik.github.io/play-edu/. Pod nim strona wygląda na rozsypaną, bo linki i style zaczynają się od `/`. Poprawnie działa dopiero na własnej domenie (albo lokalnie: `npm run build && npm run preview`).

## DNS: gdzie jest domena (stan na 2026-12-21)

- Serwery nazw: `dns1.mydevil.net`, `dns2.mydevil.net`, więc strefę DNS edytuje się w **panelu MyDevil**, nie w OVH (OVH to rejestrator).
- Poczta `kontakt@play-edu.pl` działa na MyDevil: MX `10 mail31.mydevil.net`, SPF `v=spf1 mx a include:mail31.mydevil.net -all`.
- Strona: A `@` → `212.91.26.216`. Rekord wieloznaczny `*` → CNAME `play-edu.pl` obsługuje też `www`.
- Wersja testowa: `nowa` → CNAME `wodzik.github.io`, ustawiona jako domena Pages, HTTPS wymuszony: https://nowa.play-edu.pl.

**Nie wyłączaj konta MyDevil**: bez niego przestanie działać poczta, a na nią przychodzą wiadomości z formularza.

## Przeniesienie strony na GitHub Pages

1. **Weryfikacja domeny na GitHubie** (chroni przed przejęciem domeny przez cudze repo):
   github.com → Settings (profil) → Pages → Verified domains → Add a domain → `play-edu.pl`.
   GitHub poda rekord TXT `_github-pages-challenge-wodzik` z wartością. Dodaj go w panelu MyDevil i kliknij Verify.
2. **Rekordy w panelu MyDevil** (strefa `play-edu.pl`):
   - usuń A `@` → `212.91.26.216`;
   - dodaj cztery rekordy A dla `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`;
   - opcjonalnie AAAA dla `@`: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`;
   - dodaj `www`: CNAME → `wodzik.github.io.` (jawny rekord, żeby GitHub wystawił certyfikat dla www i przekierowywał na domenę główną);
   - **MX i TXT (SPF) zostaw bez zmian.**
3. **Usuń zmienną repo `SITE_URL`** (Settings → Secrets and variables → Actions → Variables, albo `gh variable delete SITE_URL -R wodzik/play-edu`). Na czas testów ma wartość `https://nowa.play-edu.pl` i podmienia adres w linkach kanonicznych, mapie strony, podglądzie linku (`og.jpg`) i przekierowaniu formularza. Bez niej wszystko wskazuje na `https://play-edu.pl`.
4. **Repo → Settings → Pages → Custom domain**: wpisz `play-edu.pl`, zapisz. Gdy GitHub potwierdzi DNS i wystawi certyfikat (od kilku minut do kilku godzin), zaznacz **Enforce HTTPS**.
5. Sprawdź podstrony, PDF-y, audio i wyślij testową wiadomość z formularza.
6. Na MyDevil wyłącz tylko stronę (Drupal). Zrób wcześniej kopię bazy i `sites/default/files`. Konto i pocztę zostaw.

Rekord `*` sprawia, że każda poddomena trafia na GitHub Pages. Weryfikacja domeny z kroku 1 blokuje podpięcie takiej poddomeny pod cudze repo, więc jest obowiązkowa.

Wariant ostrożny: najpierw dodaj CNAME `nowa` → `wodzik.github.io.`, ustaw w Pages domenę `nowa.play-edu.pl`, przetestuj, a dopiero potem wykonaj krok 2 i zmień domenę w Pages na `play-edu.pl`.

`public/CNAME` przy deployu przez Actions jest ignorowany; domenę ustawia się w ustawieniach Pages.

## Podgląd linku (Slack, Messenger, Facebook)

Wszystkie strony pokazują kartę `public/og.jpg` (1200×630: logo, hasło, zdjęcie, Ada). Strona może podać własne zdjęcie przez `ogImage` w `<Layout>`; Astro przytnie je do 1200×630.
Komunikatory trzymają podgląd w pamięci: po zmianie karty nowy obrazek zobaczysz dopiero przy linku, którego wcześniej nie wysyłano, np. z dopiskiem `?v=2`.
