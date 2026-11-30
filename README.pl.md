# Orar

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 2.3.3 · **Ostatnia aktualizacja:** 22 listopada 2026

**Status:** stabilna · **Offline:** pełne (alarmy i powiadomienia tylko przy otwartej aplikacji)

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Orar to kalendarz i tygodniowy plan zajęć działający w jednym pliku HTML, bez serwera i bez konta. Ma widoki miesiąc / tydzień / dzień / agenda, tygodnie ISO 8601, wydarzenia ze strefami czasowymi (domyślnie Europe/Bucharest), powtarzanie w stylu RFC 5545 z edytorem wizualnym, alarmy przy otwartej karcie, obliczane rumuńskie święta państwowe (w tym ruchome, od prawosławnej Wielkanocy), import i eksport `.ics`, szablony planów (zmiany, wykład/laboratorium), kalkulator przedziałów i odliczanie.

![screenshot](screenshot.en.png)

**Aplikacja online:** https://chiuta.github.io/apps/Orar/

## Jak z niej korzystać

- **Nawigacja:** przyciski Dzisiaj / ‹ / ›, pole „Przejdź do”, albo klawiatura: `m` `w` `d` `a` (miesiąc, tydzień, dzień, agenda), `t` (dzisiaj), `n` (nowe wydarzenie), strzałki (dzień po dniu), `Page Up` / `Page Down` (poprzedni lub następny miesiąc/tydzień/dzień), `Home` / `End` (początek/koniec tygodnia), `Enter` (otwiera dzień lub wydarzenie), `?` (pomoc), `Esc` (zamyka okno dialogowe).
- **Nowe wydarzenie:** „+ Wydarzenie”. Tytuł, początek/koniec lub cały dzień, strefa czasowa, miejsce, opis, kalendarz i kategoria (kolor tekstu jest wybierany automatycznie, z kontrastem AA), alarmy (przesunięcie przed wydarzeniem) i powtarzanie.
- **Powtarzanie:** codziennie / co tydzień / co miesiąc / co rok, interwał, dni tygodnia, „2. wtorek”, „ostatni piątek”, „ostatni dzień miesiąca”, zakończenie według liczby wystąpień lub daty (`COUNT` / `UNTIL`), wyłączone daty (`EXDATE`) i dodane daty (`RDATE`). Edytor pokazuje następne 10 wystąpień. Przy edycji lub usuwaniu wybierasz: tylko to wystąpienie, to i następne, albo całą serię.
- **Kalendarze:** kilka kalendarzy, każdy z kolorem, włączanych/wyłączanych z panelu bocznego.
- **Święta:** ustawowa lista dla dowolnego roku, z dniami wolnymi i możliwymi dniami mostowymi (wyłącznie informacyjnie). Można też włączyć kalendarz prawosławny (Niedziela Palmowa, Wielki Czwartek, Wniebowstąpienie itd.) i dodać własne dni wolne.
- **Szablony planów:** zmiany 2-2-4, trzy zmiany rotacyjne, wykład/laboratorium w tygodnie parzyste/nieparzyste; generują serie wydarzeń do daty końcowej.
- **Kalkulator:** dni między dwiema datami, dni robocze (bez rumuńskich świąt państwowych, opcjonalnie także bez własnych dni wolnych) i dodawanie dni roboczych.
- **Import / eksport:** `.ics` (import z wykrywaniem duplikatów: pomiń / nadpisz / zaimportuj mimo to; eksport dla wszystkich kalendarzy lub jednego), kopia zapasowa `.fff.json`, import z CLEPSIDRA, przycisk „Wczytaj przykład” i „Usuń wszystko”.
- **Drukowanie:** przycisk „Drukuj” (tydzień, miesiąc lub agenda) używa CSS do druku bez paneli bocznych.
- **Alarmy:** patrz niżej, w części o ograniczeniach.

## Alarmy przy zamkniętej aplikacji: zweryfikowane ograniczenie i alternatywa

Aby mieć alarmy także wtedy, gdy Orar jest zamknięty: wyeksportuj kalendarz jako .ics (alarmy są zapisywane w pliku jako VALARM) i zaimportuj go do kalendarza w telefonie lub komputerze, który może je uruchomić, gdy Orar nie działa. Zaplanowane powiadomienia przeglądarki są niedostępne (Chrome porzucił Notification Triggers API), a powiadomienia push wymagają serwera, którego Orar nie ma.

Powiadomienia systemowe przechodzą przez Service Worker, gdy kontroluje on stronę (wymagane na Androidzie), a w przeciwnym razie bezpośrednio z karty; w obu przypadkach tylko przy otwartym Orar, także w tle.

Źródła: [Notification Triggers API — prace rozwojowe zakończono](https://developer.chrome.com/docs/web-platform/notification-triggers) i [Periodic Background Sync — tylko zainstalowane aplikacje, częstotliwość określa przeglądarka, a nie aplikacja](https://developer.chrome.com/docs/capabilities/periodic-background-sync). Orar może więc powiadamiać tylko przy otwarciu; istniejący Service Worker służy wyłącznie do działania offline.

## Czego NIE robi i ograniczenia

- **Alarmy dzwonią tylko przy otwartej karcie Orar** (dźwięk generowany przez WebAudio oraz, tylko jeśli wyraźnie się na to zgodzisz, powiadomienie przeglądarki). **Nie ma alarmów przy zamkniętej aplikacji, nawet jeśli zainstalujesz ją jako PWA**: bez serwera powiadomień plik lokalny nie może sam się obudzić. Przy ponownym uruchomieniu alarmy pominięte podczas zamknięcia pojawiają się w informacyjnym pasku, bez dźwięku.
- Święta i dni wolne są **obliczane wyłącznie informacyjnie i nie są źródłem oficjalnym**. Oficjalna lista to ta zawarta w przepisach i w decyzjach Rządu (przyznane dni wolne, dni mostowe). Sprawdź je tam przed podjęciem jakiejkolwiek decyzji.
- Nie synchronizuje się między urządzeniami i nie subskrybuje kalendarzy online (nie wykonuje żadnych połączeń sieciowych). Użyj eksportu/importu `.ics` lub `.fff.json`.
- Nie wysyła zaproszeń: pola `ATTENDEE` / `ORGANIZER` w importowanych plikach są ignorowane (ich liczba jest raportowana). `VTODO`, `VJOURNAL` i anulowane wydarzenia nie są importowane.
- Powtarzanie: obsługiwane są `FREQ` DAILY/WEEKLY/MONTHLY/YEARLY, `INTERVAL`, `BYDAY` (z pozycjami, np. `-1FR`), `BYMONTHDAY`, `BYMONTH`, `BYSETPOS`, `WKST`, `COUNT`, `UNTIL`, `EXDATE`, `RDATE`. `BYHOUR`, `BYMINUTE`, `BYWEEKNO`, `BYYEARDAY`, `HOURLY`/`MINUTELY`/`SECONDLY` są przy imporcie ignorowane, z ostrzeżeniem. Bardziej złożone reguły pozostają edytowalne jako tekst (surowy `RRULE`).
- Wydarzenia w nieistniejącym czasie (przejście na czas letni) są przesuwane o przesunięcie obowiązujące przed zmianą; w czasie niejednoznacznym (przejście na czas zimowy) brane jest pierwsze wystąpienie. Wydarzenia „pływające” (bez strefy czasowej) pozostają w tym samym czasie lokalnym.
- `DTSTART` jest zawsze pierwszym wystąpieniem, jak w RFC 5545, nawet jeśli nie pasuje do reguły.
- Strefy czasowe w `VTIMEZONE`, które nie są nazwami IANA, są dopasowywane według reguł do strefy IANA, w przeciwnym razie stają się stałym przesunięciem. Eksport generuje `VTIMEZONE` z przejść przeglądarki (ważne dla zakresu wydarzeń).
- Import z CLEPSIDRA: przyjmuje plan (klucz `clepsidra.schedule`: `{"weekday":[{"start":"HH:MM","end":"HH:MM","cat":"somn"}],"weekend":[…]}`) i odliczania (`clepsidra.events`: `[{"name":"…","ts":ms}]`). Bezpośredni odczyt z przeglądarki działa tylko wtedy, gdy CLEPSIDRA była uruchomiona w tym samym źródle (origin); w przeciwnym razie JSON wkleja się do okna dialogowego. CLEPSIDRA nie jest modyfikowana.
- Zmierzona wydajność: plik `.ics` o rozmiarze 1,2 MB z 5000 wydarzeń importuje się w kilka sekund, a renderowanie trwa poniżej 150 ms; powyżej kilkudziesięciu tysięcy wydarzeń ograniczeniem staje się `localStorage` (≈5 MB).

## Prywatność

Działa lokalnie i niczego nie wysyła. Dane (wydarzenia, kalendarze, ustawienia) pozostają w `localStorage`, w Twojej przeglądarce, z prefiksem `fff.orar.`. Nie ma analityki, plików cookie ani żądań sieciowych (CSP `connect-src 'none'`). Powiadomienia przeglądarki są żądane tylko wtedy, gdy wyraźnie naciśniesz przycisk w Ustawieniach.

## Formaty

- **Import `.ics`** (RFC 5545): `VEVENT`, `VTIMEZONE` (podstawowy), `RRULE`, `EXDATE`, `RDATE`, `RECURRENCE-ID`, `VALARM`, `LOCATION`, `CATEGORIES`, `DURATION`, `DTSTART;VALUE=DATE`, `TZID` (nazwy IANA, nazwy Windows, prefiks `/mozilla.org/…`, `X-LIC-LOCATION`), złamane wiersze, sekwencje ucieczki, UTF-8 (z BOM) lub windows-1252, zakończenia wierszy CRLF lub LF. Zweryfikowano na plikach w stylu Google Calendar, Outlook i Thunderbird.
- **Eksport `.ics`:** stabilny `UID`, `DTSTAMP`, łamanie na 75 bajtach bez przerywania znaków UTF-8, `VTIMEZONE`, `VALARM`, zmodyfikowane wystąpienia jako `RECURRENCE-ID`. Plik jest identyczny przy kolejnych eksportach.
- **Kopia zapasowa `.fff.json`:** `{"format":"fff-bundle","schema":1,"app":"orar","version":"1.0.0","updated":"2026-10-14","data":{…}}`.

## Dane techniczne

- Jeden `index.html`, bez zewnętrznych bibliotek, bez `eval` i bez inline handlerów. CSP: `default-src 'none'; script-src 'sha256-…'` (hash skryptu), `style-src 'unsafe-inline'` (dynamiczne style kolorów wydarzeń), `img-src`/`media-src data: blob:` i `worker-src blob:` (tylko do pobierania lokalnie generowanych plików), `connect-src 'none'`.
- Silnik powtarzania działa w czasie ściennym strefy czasowej wydarzenia i przelicza na strefę czasową wyświetlania za pomocą `Intl.DateTimeFormat` (w tym DST). Prawosławna Wielkanoc: algorytm Meeusa (kalendarz juliański) przeliczony na gregoriański.
- Testy: `node tests/test.mjs` (Playwright, Chromium, sieć zablokowana). Obejmują Wielkanoc i święta 2024–2035, 420 reguł RRULE porównanych z `python-dateutil` (wstępnie obliczona wyrocznia w `tests/oracle_rrule.json`), powtarzanie w miesiącach 31-dniowych, rok przestępny i DST, round-trip `.ics` z realistycznymi plikami, niezależną walidację eksportu (parser napisany osobno w teście, plus `tests/ics_check.py` z `icalendar` i `dateutil`, opcjonalnie), 5000 wydarzeń, interfejs w 8 językach, axe-core, przepełnienie poziome, drukowanie, motywy.

## Strony trzecie

Nie zawiera kodu stron trzecich. Testy używają Playwright, axe-core (wstrzykiwanego tylko w testach) oraz, opcjonalnie, `icalendar` i `python-dateutil` (BSD) do niezależnych kontroli.

## Tłumaczenia

Językiem referencyjnym jest rumuński. Angielski powstał razem z rumuńskim, ale nie został zweryfikowany przez native speakera; **francuski, włoski, hiszpański, portugalski, węgierski i niemiecki to tłumaczenia maszynowe, niezweryfikowane przez native speakerów.** Poprawki są mile widziane.

## Licencja

Licencja: MIT — zobacz plik `LICENSE` w katalogu głównym repozytorium.

## Historia

- 2.1.0 — 2026-10-27: powiadomienia systemowe przechodzą przez Service Worker, gdy kontroluje on stronę (wymagane na Androidzie), z rozwiązaniem zastępczym `new Notification`; ograniczenie alarmów przy zamkniętej aplikacji jest udokumentowane, z alternatywą `.ics`/VALARM; Status/Offline.
- 2.0.0 — 2026-10-26: „Znajdź wolny termin” (strefy czasowe, święta, zajęty kalendarz) i zaproszenia `.ics`.
- 1.0.0 — 2026-10-14: pierwsza wersja.
