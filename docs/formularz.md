# Formularz kontaktowy (Web3Forms)

Formularz w `src/components/ContactForm.astro` wysyła JSON do `https://api.web3forms.com/submit`. Web3Forms przesyła wiadomość mailem na adres przypisany do klucza. Nie trzeba backendu ani PHP.

## Konfiguracja

Klucz (Access Key dla `kontakt@play-edu.pl`) jest już wpisany w `web3formsKey` w `src/data/site.ts` (2026-12-21).
W panelu Web3Forms warto ustawić dozwoloną domenę `play-edu.pl`, żeby klucz nie działał z innych stron.
Pole „Redirect URL” w panelu zostaw puste: adres przekierowania wysyła sam formularz (ukryte pole `redirect`).

Klucz jest publiczny z założenia (widać go w HTML): pozwala tylko wysłać wiadomość na adres, który go wygenerował.

## Zachowanie

- Z JavaScriptem: wysyłka w tle (JSON), komunikat pod przyciskiem, bez przeładowania strony. Redirect nie jest używany.
- Bez JavaScriptu: zwykły POST do Web3Forms, potem przekierowanie na `https://play-edu.pl/dziekuje` (strona `src/pages/dziekuje.astro`, wyłączona z indeksowania).
- Pola: „Jak się nazywasz?”, „Twój email”, „Tytuł”, „Wiadomość”, takie same jak w Drupalu.
- Walidacja w przeglądarce. Przy błędzie fokus wraca na pierwsze złe pole.
- Ochrona przed spamem: ukryte pole `botcheck`. Jeśli spam się pojawi, Web3Forms ma też hCaptcha w planie darmowym.
- Mail przychodzi z tematem `play-edu.pl: <Tytuł>`, a „Odpowiedz” trafia do nadawcy.
- Bez klucza formularz pokazuje błąd z adresem e-mail i loguje przyczynę w konsoli.

## Limity

Plan darmowy: 250 wiadomości miesięcznie, więcej niż potrzeba. Alternatywa przy problemach: Formspree (zmiana adresu i nazw pól w skrypcie).
