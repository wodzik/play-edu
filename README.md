# Play Edu: strona play-edu.pl

Statyczna strona Play Edu (Lucyna Wodzikowska, zabawy z kodowaniem dla dzieci 3–10 lat).
Zastępuje poprzednią wersję na Drupalu. Zbudowana w [Astro](https://astro.build), hostowana na GitHub Pages.

## Uruchomienie

```bash
npm install
npm run dev      # podgląd na http://localhost:4321
npm run build    # gotowa strona w dist/
npm run preview  # podgląd zbudowanej wersji
```

Wymagany Node 22.12+ (CI używa Node 24).

## Dokumentacja

- [docs/edycja-tresci.md](docs/edycja-tresci.md): jak zmienić tekst, zdjęcie, PDF, produkt, dodać podstronę
- [docs/architektura.md](docs/architektura.md): struktura projektu i decyzje techniczne
- [docs/animacje.md](docs/animacje.md): efekty przewijania i robot na kratownicy
- [docs/formularz.md](docs/formularz.md): formularz kontaktowy przez Web3Forms
- [docs/deploy.md](docs/deploy.md): publikacja na GitHub Pages i przeniesienie domeny
- [docs/migracja.md](docs/migracja.md): co przeniesiono z Drupala i co zostało do zrobienia

Zmiany treści na prośbę klientki robimy przez Claude Code: zasady dla agenta są w [AGENTS.md](AGENTS.md).
