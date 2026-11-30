# Orar

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 2.3.3 · **Lasta ĝisdatigo:** 2026-11-22

**Stato:** stabila · **Senrete:** kompleta (alarmoj kaj sciigoj nur dum la aplikaĵo estas malfermita)

Interfacaj lingvoj: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Orar estas kalendaro kaj semajna horaro, kiu funkcias en unu sola HTML-dosiero, sen servilo kaj sen konto. Ĝi havas monatajn / semajnajn / tagajn / taglibrajn vidojn, ISO 8601-semajnojn, eventojn kun horzonoj (Europe/Bucharest implicite), ripetojn laŭ RFC 5545 kun vidreĝima redaktilo, alarmojn dum la langeto estas malfermita, kalkulitajn rumanajn ŝtatajn feriojn (inkluzive de la movaj, ekde la ortodoksa Pasko), importon kaj eksporton de `.ics`, horarŝablonojn (deĵoroj, prelego/laboratorio), kalkulilon de intervaloj kaj retrokalkulon.

![screenshot](screenshot.en.png)

**Vivanta aplikaĵo:** https://chiuta.github.io/apps/Orar/

## Kiel uzi ĝin

- **Navigado:** la butonoj Hodiaŭ / ‹ / ›, la kampo «Iri al» aŭ la klavaro: `m` `w` `d` `a` (monato, semajno, tago, taglibro), `t` (hodiaŭ), `n` (nova evento), sagoj (tago post tago), `Page Up` / `Page Down` (antaŭa aŭ sekva monato/semajno/tago), `Home` / `End` (komenco/fino de la semajno), `Enter` (malfermi la tagon aŭ la eventon), `?` (helpo), `Esc` (fermi la dialogon).
- **Nova evento:** «+ Evento». Titolo, komenco/fino aŭ tuta tago, horzono, loko, priskribo, kalendaro kaj kategorio (la teksta koloro estas elektata aŭtomate, kun AA-kontrasto), alarmoj (deŝovo antaŭ la evento) kaj ripeto.
- **Ripeto:** ĉiutage / ĉiusemajne / ĉiumonate / ĉiujare, intervalo, semajntagoj, «dua mardo», «lasta vendredo», «lasta tago de la monato», fino laŭ nombro de aperoj aŭ laŭ dato (`COUNT` / `UNTIL`), ekskluditaj datoj (`EXDATE`) kaj aldonitaj datoj (`RDATE`). La redaktilo montras la sekvajn 10 aperojn. Redaktante aŭ forigante vi elektas: nur ĉi tiun aperon, ĉi tiun kaj la sekvajn, aŭ la tutan serion.
- **Kalendaroj:** pluraj kalendaroj, ĉiu kun sia koloro, ŝaltataj/malŝaltataj el la flanka panelo.
- **Ferioj:** la leĝa listo por ajna jaro, kun la liberaj tagoj kaj la eblaj pontotagoj (nur informa). Eblas ankaŭ ŝalti ortodoksan kalendaron (Palmofesto, Sankta Ĵaŭdo, Ĉieliro ktp.) kaj aldoni viajn proprajn liberajn tagojn.
- **Horarŝablonoj:** deĵoroj 2-2-4, tri rotaciantaj deĵoroj, prelego/laboratorio en paraj/neparaj semajnoj; ili generas seriojn de eventoj ĝis findato.
- **Kalkulilo:** tagoj inter du datoj, laborotagoj (sen la rumanaj ŝtataj ferioj, laŭvole sen viaj propraj liberaj tagoj) kaj aldono de laborotagoj.
- **Importo / eksporto:** `.ics` (importo kun detekto de duoblaĵoj: preterlasi / anstataŭigi / tamen importi; eksporto por ĉiuj kalendaroj aŭ por unu), rezerva kopio `.fff.json`, importo el CLEPSIDRA, butono «Ŝargi ekzemplon» kaj «Forigi ĉion».
- **Presado:** la butono «Presi» (semajno, monato aŭ taglibro) uzas presan CSS sen flankaj paneloj.
- **Alarmoj:** vidu sube, sub la limigoj.

## Alarmoj kun fermita aplikaĵo: kontrolita limigo kaj alternativo

Por alarmoj eĉ kiam Orar estas fermita: eksportu la kalendaron kiel .ics (la alarmoj estas skribataj en la dosieron kiel VALARM) kaj importu ĝin en la kalendaron de via telefono aŭ komputilo, kiu povas sonorigi ilin dum Orar ne funkcias. Programitaj sciigoj de la retumilo ne disponeblas (Chrome forlasis la Notification Triggers API), kaj puŝsciigoj postulas servilon, kiun Orar ne havas.

Sistemaj sciigoj pasas tra la Service Worker kiam ĝi regas la paĝon (deviga ĉe Android) kaj alie rekte el la langeto; en ambaŭ kazoj nur dum Orar estas malfermita, eĉ en la fono.

Fontoj: [Notification Triggers API — la evoluigo finiĝis](https://developer.chrome.com/docs/web-platform/notification-triggers) kaj [Periodic Background Sync — nur por instalitaj aplikaĵoj, la oftecon decidas la retumilo, ne la aplikaĵo](https://developer.chrome.com/docs/capabilities/periodic-background-sync). Do Orar povas sciigi nur kiam ĝi estas malfermita; la ekzistanta Service Worker servas nur la senretan funkciadon.

## Kion ĝi NE faras, kaj la limigoj

- **Alarmoj sonoras nur dum la langeto de Orar estas malfermita** (sono generita per WebAudio kaj, nur se vi eksplicite akceptas, sciigo de la retumilo). **Ne ekzistas alarmoj kiam la aplikaĵo estas fermita, eĉ ne se vi instalas ĝin kiel PWA**: sen sciiga servilo, loka dosiero ne povas vekiĝi mem. Ĉe rekomenco, la alarmoj maltrafitaj dum ĝi estis fermita aperas en informa rubando, sen sono.
- Ferioj kaj liberaj tagoj estas **kalkulitaj nur por informo kaj ne estas oficiala fonto**. La oficiala listo estas tiu en la leĝaro kaj en la decidoj de la Registaro (koncesiitaj liberaj tagoj, pontotagoj). Kontrolu ilin tie antaŭ ajna decido.
- Ĝi ne sinkronigas inter aparatoj kaj ne abonas retajn kalendarojn (ĝi faras neniujn retajn alvokojn). Uzu eksporton/importon de `.ics` aŭ `.fff.json`.
- Ĝi ne sendas invitojn: la kampoj `ATTENDEE` / `ORGANIZER` en la importitaj dosieroj estas ignorataj (ilia nombro estas raportata). `VTODO`, `VJOURNAL` kaj nuligitaj eventoj ne estas importataj.
- Ripetoj: estas subtenataj `FREQ` DAILY/WEEKLY/MONTHLY/YEARLY, `INTERVAL`, `BYDAY` (kun pozicioj, ekz. `-1FR`), `BYMONTHDAY`, `BYMONTH`, `BYSETPOS`, `WKST`, `COUNT`, `UNTIL`, `EXDATE`, `RDATE`. `BYHOUR`, `BYMINUTE`, `BYWEEKNO`, `BYYEARDAY`, `HOURLY`/`MINUTELY`/`SECONDLY` estas ignorataj dum importo, kun averto. Pli kompleksaj reguloj restas redakteblaj kiel teksto (kruda `RRULE`).
- Eventoj je neekzistanta horo (transiro al somera horo) estas movataj per la deŝovo valida antaŭ la transiro; je ambigua horo (transiro al vintra horo) estas prenata la unua apero. «Flosantaj» eventoj (sen horzono) restas je la sama loka horo.
- `DTSTART` estas ĉiam la unua apero, kiel en RFC 5545, eĉ se ĝi ne kongruas kun la regulo.
- Horzonoj en `VTIMEZONE`, kiuj ne estas IANA-nomoj, estas kongruigataj laŭ reguloj kun IANA-zono, alie ili fariĝas fiksa deŝovo. La eksporto generas `VTIMEZONE` el la transiroj de la retumilo (valida por la intervalo de la eventoj).
- Importo el CLEPSIDRA: ĝi akceptas la horaron (ŝlosilo `clepsidra.schedule`: `{"weekday":[{"start":"HH:MM","end":"HH:MM","cat":"somn"}],"weekend":[…]}`) kaj la retrokalkulojn (`clepsidra.events`: `[{"name":"…","ts":ms}]`). Rekta legado el la retumilo funkcias nur se CLEPSIDRA funkciis en la sama origino; alie la JSON estas algluata en la dialogon. CLEPSIDRA ne estas modifata.
- Mezurita rapideco: `.ics`-dosiero de 1,2 MB kun 5000 eventoj estas importata en kelkaj sekundoj, kaj la bildigoj daŭras malpli ol 150 ms; preter kelkaj dekoj de miloj da eventoj, `localStorage` (≈5 MB) fariĝas la limo.

## Privateco

Ĝi funkcias loke kaj nenion sendas. La datenoj (eventoj, kalendaroj, agordoj) restas en `localStorage`, en via retumilo, kun la prefikso `fff.orar.`. Ne ekzistas analizoj, kuketoj aŭ retaj petoj (CSP `connect-src 'none'`). Sciigoj de la retumilo estas petataj nur se vi eksplicite premas la butonon en Agordoj.

## Formatoj

- **Importo de `.ics`** (RFC 5545): `VEVENT`, `VTIMEZONE` (baza), `RRULE`, `EXDATE`, `RDATE`, `RECURRENCE-ID`, `VALARM`, `LOCATION`, `CATEGORIES`, `DURATION`, `DTSTART;VALUE=DATE`, `TZID` (IANA-nomoj, Windows-nomoj, prefikso `/mozilla.org/…`, `X-LIC-LOCATION`), falditaj linioj, eskapoj, UTF-8 (kun BOM) aŭ windows-1252, linifinoj CRLF aŭ LF. Kontrolita per dosieroj laŭ la stilo de Google Calendar, Outlook kaj Thunderbird.
- **Eksporto de `.ics`:** stabila `UID`, `DTSTAMP`, faldado je 75 bajtoj sen rompi UTF-8-signojn, `VTIMEZONE`, `VALARM`, modifitaj aperoj kiel `RECURRENCE-ID`. La dosiero estas identa en sinsekvaj eksportoj.
- **Rezerva kopio `.fff.json`:** `{"format":"fff-bundle","schema":1,"app":"orar","version":"1.0.0","updated":"2026-10-14","data":{…}}`.

## Teknika

- Unu sola `index.html`, sen eksteraj bibliotekoj, sen `eval` kaj sen enliniaj traktiloj. CSP: `default-src 'none'; script-src 'sha256-…'` (la haŝo de la skripto), `style-src 'unsafe-inline'` (la dinamikaj stiloj de eventokoloroj), `img-src`/`media-src data: blob:` kaj `worker-src blob:` (nur por elŝuto de loke generitaj dosieroj), `connect-src 'none'`.
- La ripetmotoro laboras en la murhoro de la horzono de la evento kaj konvertas al la montra horzono per `Intl.DateTimeFormat` (inkluzive de DST). Ortodoksa Pasko: la algoritmo de Meeus (julia kalendaro) konvertita al gregoria.
- Testoj: `node tests/test.mjs` (Playwright, Chromium, reto blokita). Ili kovras Paskon kaj feriojn 2024–2035, 420 RRULE-regulojn komparitajn kun `python-dateutil` (antaŭkalkulita orakolo en `tests/oracle_rrule.json`), ripetojn en monatoj de 31 tagoj, superjaron kaj DST, `.ics` round-trip kun realismaj dosieroj, sendependan validigon de la eksporto (analizilo skribita aparte en la testo, plus `tests/ics_check.py` kun `icalendar` kaj `dateutil`, laŭvola), 5000 eventojn, la interfacon en 8 lingvoj, axe-core, horizontalan superfluon (overflow), presadon, temojn.

## Triaj partioj

Ĝi enhavas neniun kodon de triaj partioj. La testoj uzas Playwright, axe-core (injektita nur en testoj) kaj, laŭvole, `icalendar` kaj `python-dateutil` (BSD) por sendependaj kontroloj.

## Tradukoj

La rumana estas la referenca lingvo. La angla estas verkita kune kun la rumana, sed ne estas kontrolita de denaska parolanto; **la franca, itala, hispana, portugala, hungara kaj germana estas maŝintradukoj, ne kontrolitaj de denaskaj parolantoj.** Korektoj estas bonvenaj.

## Licenco

Licenco: MIT — vidu la dosieron `LICENSE` en la radiko de la deponejo.

## Historio

- 2.1.0 — 2026-10-27: sistemaj sciigoj pasas tra la Service Worker kiam ĝi regas la paĝon (deviga ĉe Android), kun rezerva `new Notification`; la limigo de alarmoj kun fermita aplikaĵo estas dokumentita, kun la alternativo `.ics`/VALARM; Stato/Senrete.
- 2.0.0 — 2026-10-26: «Trovi tempoloĝon» (horzonoj, ferioj, okupita kalendaro) kaj invitoj `.ics`.
- 1.0.0 — 2026-10-14: unua versio.
