# Matura bez paniki — strona sprzedażowa e-booka

Statyczna, responsywna strona sprzedażowa publikacji **„Matematyka od podstaw do matury 2027”**.

## Zawartość repozytorium

- `index.html` — treść strony.
- `styles.css` — style, responsywność i animacje.
- `script.js` — menu, FAQ, animacje i obsługa przycisku zakupu.
- `site-config.js` — cena, dane sprzedawcy i skonfigurowany adres oferty Naffy.
- `assets/` — okładka/mockup, ilustracja hero i podglądy stron PDF.
- `netlify.toml` — konfiguracja publikacji strony na Netlify.
- `.github/PULL_REQUEST_TEMPLATE.md` — checklista dla przyszłych zmian.

## Dane oferty

- Cena: **39,99 zł**
- Sprzedawca: **Hubert Kokociński**
- Kontakt: **hkokocinski@onet.pl**
- Płatność: przycisk zakupu jest skonfigurowany z adresem oferty Naffy podanym przez właściciela strony.

Adres do korespondencji oraz dane rejestrowe/NIP pozostają do uzupełnienia. Przed rozpoczęciem sprzedaży należy sprawdzić w Naffy, czy cena produktu jest ustawiona na 39,99 zł, płatności są aktywne, tryb testowy jest wyłączony i pełny PDF jest przypisany do oferty.

**Pełny e-book PDF nie znajduje się w publicznym repozytorium.** Plik należy wgrać do platformy sprzedażowej, która po opłaceniu zamówienia dostarczy go klientowi.

## Uruchomienie lokalne

W katalogu projektu uruchom:

```bash
python -m http.server 8000
```

Otwórz `http://localhost:8000`.

## Wdrożenie i automatyczne publikowanie przez Netlify

Po jednorazowym połączeniu repozytorium w panelu Netlify ustaw:

- Repository: `kokocinski02-dotcom/Matura-bez-Paniki`
- Production branch: `main`
- Build command: puste
- Publish directory: `.`

Po połączeniu repozytorium z Netlify każdy commit do `main` powinien uruchamiać wdrożenie. Sam zapis commitu w GitHubie nie potwierdza jeszcze, że wdrożenie Netlify zakończyło się sukcesem. Włącz też **Deploy Previews**, aby zobaczyć podgląd pull requesta przed scaleniem.

### Przyszłe zmiany z Codex

1. Utwórz osobną gałąź, np. `codex/poprawka-typografii`.
2. Wprowadź i zapisz zmiany w commicie.
3. Otwórz pull request do `main`.
4. Sprawdź Netlify Deploy Preview i checklistę PR.
5. Po akceptacji scal pull request — Netlify opublikuje zmiany z `main`.

Połączenie konta Netlify z GitHub wymaga jednorazowej autoryzacji w panelu Netlify; nie można go dokończyć samą zmianą plików w repozytorium.

## Ważne informacje o produkcie

Publikacja ma 40 stron. Materiał opracowano pod Formułę 2023; osoby zdające Formułę 2015 powinny sprawdzić właściwy informator CKE. E-book jest niezależnym materiałem edukacyjnym i nie jest zatwierdzony przez CKE. Nie gwarantuje wyniku egzaminu.
