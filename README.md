# CasperLukeT

Moja strona startowa z krótkim intro inspirowanym reaktorem łukowym z Iron Mana. Reaktor składa się z części, zapala się niebieskie światło, a pod nim pojawia się metaliczny napis CasperLukeT.

Chciałem, żeby intro było dodatkiem do strony, więc pokazuje się tylko przy pierwszej wizycie. Trwa pięć sekund, nie ma dźwięku i można je od razu pominąć przyciskiem **Skip** albo klawiszem **Escape**. Po zakończeniu odsłania stronę.

Przeglądarka zapamiętuje wizytę w `localStorage`. Odświeżenie, nowa karta czy powrót następnego dnia nie uruchamiają filmu ponownie. Wyczyszczenie danych strony, inny profil przeglądarki lub inne urządzenie oznaczają nową pierwszą wizytę.

Strona korzysta ze zwykłego HTML, CSS i JavaScriptu. Treść znajduje się w `index.html`, wygląd w `styles.css`, a obsługa intro w `intro.js`. Film jest w folderze `assets`. Nie trzeba instalować dodatkowych bibliotek ani niczego budować.

Jeśli film się nie załaduje, strona otwiera się bez niego. Intro jest też pomijane przy włączonym ograniczeniu ruchu w ustawieniach systemu.

Stronę można opublikować przez GitHub Pages: pliki trafiają do głównego katalogu repozytorium, a w **Settings → Pages** należy wybrać **Deploy from a branch**, gałąź `main` i folder `/ (root)`.

Do sprawdzenia lokalnie wystarczy prosty serwer, na przykład z Pythona, uruchomiony w katalogu projektu:

```sh
python -m http.server 8000
```

Potem stronę można otworzyć pod adresem [localhost:8000](http://localhost:8000).

Żeby ponownie sprawdzić intro, można usunąć jego zapis w konsoli przeglądarki na tej stronie i ją odświeżyć:

```js
localStorage.removeItem('casperluket:intro:seen');
```
