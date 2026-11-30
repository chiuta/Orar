# Orar

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 2.3.3 · **Posljednje ažuriranje:** 22. studenoga 2026.

**Status:** stabilna · **Izvan mreže:** potpuno (alarmi i obavijesti samo dok je aplikacija otvorena)

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Orar je kalendar i tjedni raspored koji radi u jednoj HTML datoteci, bez poslužitelja i bez računa. Ima prikaze mjesec / tjedan / dan / dnevni red, ISO 8601 tjedne, događaje s vremenskim zonama (zadano Europe/Bucharest), ponavljanja u stilu RFC 5545 s vizualnim uređivačem, alarme dok je kartica otvorena, izračunate rumunjske državne praznike (uključujući pomične, od pravoslavnog Uskrsa), uvoz i izvoz `.ics`, predloške rasporeda (smjene, predavanje/laboratorij), kalkulator intervala i odbrojavanje.

![screenshot](screenshot.en.png)

**Aplikacija na mreži:** https://chiuta.github.io/apps/Orar/

## Kako se koristi

- **Navigacija:** gumbi Danas / ‹ / ›, polje „Idi na”, ili tipkovnica: `m` `w` `d` `a` (mjesec, tjedan, dan, dnevni red), `t` (danas), `n` (novi događaj), strelice (dan po dan), `Page Up` / `Page Down` (prethodni ili sljedeći mjesec/tjedan/dan), `Home` / `End` (početak/kraj tjedna), `Enter` (otvara dan ili događaj), `?` (pomoć), `Esc` (zatvara dijalog).
- **Novi događaj:** „+ Događaj”. Naslov, početak/kraj ili cijeli dan, vremenska zona, mjesto, opis, kalendar i kategorija (boja teksta bira se automatski, s AA kontrastom), alarmi (pomak prije događaja) i ponavljanje.
- **Ponavljanje:** dnevno / tjedno / mjesečno / godišnje, interval, dani u tjednu, „2. utorak”, „posljednji petak”, „posljednji dan u mjesecu”, završetak prema broju ponavljanja ili prema datumu (`COUNT` / `UNTIL`), izuzeti datumi (`EXDATE`) i dodani datumi (`RDATE`). Uređivač prikazuje sljedećih 10 ponavljanja. Pri uređivanju ili brisanju birate: samo ovo pojavljivanje, ovo i sljedeća, ili cijelu seriju.
- **Kalendari:** više kalendara, svaki s bojom, koji se uključuju/isključuju iz bočne ploče.
- **Praznici:** zakonski popis za bilo koju godinu, s neradnim danima i mogućim mostovima (samo informativno). Može se uključiti i pravoslavni kalendar (Cvjetnica, Veliki četvrtak, Uzašašće itd.) te dodati vlastiti slobodni dani.
- **Predlošci rasporeda:** smjene 2-2-4, tri rotirajuće smjene, predavanje/laboratorij u parnim/neparnim tjednima; generiraju serije događaja do završnog datuma.
- **Kalkulator:** dani između dvaju datuma, radni dani (bez rumunjskih državnih praznika, po želji i bez vlastitih slobodnih dana) i dodavanje radnih dana.
- **Uvoz / izvoz:** `.ics` (uvoz s otkrivanjem duplikata: preskoči / prepiši / ipak uvezi; izvoz za sve kalendare ili za jedan), sigurnosna kopija `.fff.json`, uvoz iz CLEPSIDRA, gumb „Učitaj primjer” i „Izbriši sve”.
- **Ispis:** gumb „Ispis” (tjedan, mjesec ili dnevni red) koristi CSS za ispis bez bočnih ploča.
- **Alarmi:** vidi dolje, u odjeljku o ograničenjima.

## Alarmi sa zatvorenom aplikacijom: provjereno ograničenje i alternativa

Za alarme i kad je Orar zatvoren: izvezite kalendar kao .ics (alarmi se u datoteku upisuju kao VALARM) i uvezite ga u kalendar na telefonu ili računalu, koji ih može oglasiti dok Orar ne radi. Zakazane obavijesti preglednika nisu dostupne (Chrome je napustio Notification Triggers API), a push obavijesti zahtijevaju poslužitelj koji Orar nema.

Sistemske obavijesti idu preko Service Workera kad on kontrolira stranicu (potrebno na Androidu), a inače izravno iz kartice; u oba slučaja samo dok je Orar otvoren, čak i u pozadini.

Izvori: [Notification Triggers API — razvoj je završen](https://developer.chrome.com/docs/web-platform/notification-triggers) i [Periodic Background Sync — samo instalirane aplikacije, učestalost određuje preglednik, a ne aplikacija](https://developer.chrome.com/docs/capabilities/periodic-background-sync). Dakle, Orar može obavještavati samo dok je otvoren; postojeći Service Worker služi isključivo za rad izvan mreže.

## Što NE radi i ograničenja

- **Alarmi zvone samo dok je kartica Orar otvorena** (zvuk generiran pomoću WebAudio i, samo ako to izričito prihvatite, obavijest preglednika). **Nema alarma kad je aplikacija zatvorena, čak ni ako je instalirate kao PWA**: bez poslužitelja obavijesti, lokalna se datoteka ne može sama probuditi. Pri ponovnom pokretanju alarmi propušteni dok je bila zatvorena prikazuju se u informativnom banneru, bez zvuka.
- Praznici i neradni dani **izračunati su informativno i nisu službeni izvor**. Službeni popis je onaj u zakonodavstvu i u odlukama Vlade (odobreni slobodni dani, mostovi). Provjerite ih tamo prije svake odluke.
- Ne sinkronizira se među uređajima i ne pretplaćuje se na mrežne kalendare (ne obavlja mrežne pozive). Koristite izvoz/uvoz `.ics` ili `.fff.json`.
- Ne šalje pozivnice: polja `ATTENDEE` / `ORGANIZER` u uvezenim datotekama se zanemaruju (njihov se broj prijavljuje). `VTODO`, `VJOURNAL` i otkazani događaji ne uvoze se.
- Ponavljanja: podržani su `FREQ` DAILY/WEEKLY/MONTHLY/YEARLY, `INTERVAL`, `BYDAY` (s pozicijama, npr. `-1FR`), `BYMONTHDAY`, `BYMONTH`, `BYSETPOS`, `WKST`, `COUNT`, `UNTIL`, `EXDATE`, `RDATE`. `BYHOUR`, `BYMINUTE`, `BYWEEKNO`, `BYYEARDAY`, `HOURLY`/`MINUTELY`/`SECONDLY` zanemaruju se pri uvozu, uz upozorenje. Složenija pravila ostaju uređljiva kao tekst (sirovi `RRULE`).
- Događaji u nepostojeće vrijeme (prelazak na ljetno računanje vremena) pomiču se za pomak koji je vrijedio prije prelaska; u dvosmisleno vrijeme (prelazak na zimsko računanje vremena) uzima se prvo pojavljivanje. „Plutajući” događaji (bez vremenske zone) ostaju u istom lokalnom vremenu.
- `DTSTART` je uvijek prvo pojavljivanje, kao u RFC 5545, čak i ako ne odgovara pravilu.
- Vremenske zone u `VTIMEZONE` koje nisu IANA nazivi usklađuju se prema pravilima s IANA zonom, a inače postaju fiksni pomak. Izvoz generira `VTIMEZONE` iz prijelaza preglednika (vrijedi za raspon događaja).
- Uvoz iz CLEPSIDRA: prihvaća raspored (ključ `clepsidra.schedule`: `{"weekday":[{"start":"HH:MM","end":"HH:MM","cat":"somn"}],"weekend":[…]}`) i odbrojavanja (`clepsidra.events`: `[{"name":"…","ts":ms}]`). Izravno čitanje iz preglednika radi samo ako je CLEPSIDRA bila pokrenuta na istom izvoru (origin); inače se JSON zalijepi u dijalog. CLEPSIDRA se ne mijenja.
- Izmjerene performanse: `.ics` datoteka od 1,2 MB s 5000 događaja uvozi se za nekoliko sekundi, a iscrtavanje traje manje od 150 ms; iznad nekoliko desetaka tisuća događaja ograničenje postaje `localStorage` (≈5 MB).

## Privatnost

Radi lokalno i ništa ne šalje. Podaci (događaji, kalendari, postavke) ostaju u `localStorage`, u vašem pregledniku, s prefiksom `fff.orar.`. Nema analitike, kolačića ni mrežnih zahtjeva (CSP `connect-src 'none'`). Obavijesti preglednika traže se samo ako izričito pritisnete gumb u Postavkama.

## Formati

- **Uvoz `.ics`** (RFC 5545): `VEVENT`, `VTIMEZONE` (osnovno), `RRULE`, `EXDATE`, `RDATE`, `RECURRENCE-ID`, `VALARM`, `LOCATION`, `CATEGORIES`, `DURATION`, `DTSTART;VALUE=DATE`, `TZID` (IANA nazivi, Windows nazivi, prefiks `/mozilla.org/…`, `X-LIC-LOCATION`), prelomljeni retci, escape sekvence, UTF-8 (s BOM-om) ili windows-1252, završeci redaka CRLF ili LF. Provjereno datotekama u stilu Google Calendara, Outlooka i Thunderbirda.
- **Izvoz `.ics`:** stabilni `UID`, `DTSTAMP`, prijelom na 75 bajtova bez prekidanja UTF-8 znakova, `VTIMEZONE`, `VALARM`, izmijenjena pojavljivanja kao `RECURRENCE-ID`. Datoteka je identična pri uzastopnim izvozima.
- **Sigurnosna kopija `.fff.json`:** `{"format":"fff-bundle","schema":1,"app":"orar","version":"1.0.0","updated":"2026-10-14","data":{…}}`.

## Tehnički podaci

- Jedan `index.html`, bez vanjskih biblioteka, bez `eval` i bez inline rukovatelja. CSP: `default-src 'none'; script-src 'sha256-…'` (hash skripte), `style-src 'unsafe-inline'` (dinamički stilovi boja događaja), `img-src`/`media-src data: blob:` i `worker-src blob:` (samo za preuzimanje lokalno generiranih datoteka), `connect-src 'none'`.
- Mehanizam ponavljanja radi u zidnom vremenu vremenske zone događaja i pretvara u vremensku zonu prikaza pomoću `Intl.DateTimeFormat` (uključujući DST). Pravoslavni Uskrs: Meeusov algoritam (julijanski kalendar) pretvoren u gregorijanski.
- Testovi: `node tests/test.mjs` (Playwright, Chromium, mreža blokirana). Pokrivaju Uskrs i praznike 2024.–2035., 420 RRULE pravila uspoređenih s `python-dateutil` (unaprijed izračunati orakul u `tests/oracle_rrule.json`), ponavljanja u mjesecima od 31 dana, prijestupnu godinu i DST, `.ics` round-trip s realističnim datotekama, neovisnu provjeru izvoza (parser napisan zasebno u testu, plus `tests/ics_check.py` s `icalendar` i `dateutil`, neobavezno), 5000 događaja, sučelje na 8 jezika, axe-core, horizontalno preljevanje, ispis, teme.

## Treće strane

Ne sadrži kôd trećih strana. Testovi koriste Playwright, axe-core (ubacuje se samo u testovima) i, neobavezno, `icalendar` i `python-dateutil` (BSD) za neovisne provjere.

## Prijevodi

Rumunjski je referentni jezik. Engleski je pisan zajedno s rumunjskim, ali ga nije provjerio izvorni govornik; **francuski, talijanski, španjolski, portugalski, mađarski i njemački strojni su prijevodi koje nisu provjerili izvorni govornici.** Ispravci su dobrodošli.

## Licencija

Licencija: MIT — vidi datoteku `LICENSE` u korijenu repozitorija.

## Povijest

- 2.1.0 — 2026-10-27: sistemske obavijesti idu preko Service Workera kad on kontrolira stranicu (potrebno na Androidu), s rezervnom opcijom `new Notification`; ograničenje alarma sa zatvorenom aplikacijom je dokumentirano, s alternativom `.ics`/VALARM; Status/Izvan mreže.
- 2.0.0 — 2026-10-26: „Pronađi termin” (vremenske zone, praznici, zauzet kalendar) i `.ics` pozivnice.
- 1.0.0 — 2026-10-14: prva verzija.
