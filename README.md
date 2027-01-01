# CasperLukeT

Krótkie intro prowadzące do [mojego profilu na GitHubie](https://github.com/CasperLukeT). Na czarnym tle składa się reaktor łukowy, zapala się niebieskie światło i pojawia się metaliczny napis CasperLukeT. Po pięciu sekundach przeglądarka automatycznie otwiera profil.

Przycisk **Skip** i klawisz **Escape** pozwalają przejść od razu. Nie ma dodatkowej strony pomiędzy animacją a GitHubem.

Intro wyświetla się raz w danym profilu przeglądarki. Zapis w `localStorage` powstaje dopiero po zakończeniu filmu albo po wybraniu Skip. Przy kolejnych wejściach od razu otwiera się GitHub. Nieudana próba odtworzenia nie jest zapisywana jako obejrzana. Wyczyszczenie danych strony, inna domena, inne urządzenie lub inny profil przeglądarki pozwalają zobaczyć intro ponownie.

Do ponownego sprawdzenia animacji wystarczy dopisać `?intro=1` do adresu strony, np. [casperluket.github.io/?intro=1](https://casperluket.github.io/?intro=1). Ten tryb działa także po wcześniejszym obejrzeniu; po filmie nadal przechodzi do GitHuba.

Wideo zachowuje proporcje i mieści się w oknie również na szerokim monitorze. Jest bez dźwięku. Gdy przeglądarka blokuje automatyczne odtwarzanie, pojawia się przycisk **Play intro**. Jeśli plik jest niedostępny albo odtwarzanie się zawiesi, otwiera się profil. W zwykłym trybie brak dostępu do pamięci przeglądarki lub włączone ograniczenie ruchu również pomijają animację.

Strona korzysta ze zwykłego HTML, CSS i JavaScriptu. Pliki `index.html`, `styles.css`, `intro.js` oraz folder `assets` powinny leżeć w głównym katalogu repozytorium. W **Settings → Pages** należy wybrać **Deploy from a branch**, gałąź `main` i folder `/ (root)`.

Przy aktualizacji wystarczy nadpisać pliki w tym samym repozytorium. Wersja z automatycznym przekierowaniem ma osobny klucz pamięci, więc wcześniejszy zapis ze strony startowej nie blokuje jej pierwszego odtworzenia. Nie zmieniaj klucza `casperluket:intro:redirect:v2` przy zwykłych aktualizacjach.

Do testu lokalnego można uruchomić `python -m http.server 8000` w katalogu projektu i otworzyć [localhost:8000/?intro=1](http://localhost:8000/?intro=1).
