# Orar

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versia:** 2.3.3 · **Anglutni nevipen:** 2026-11-22

**Statusi:** stabilo · **Offline:** sasto (alarmuri thaj avizuri numa sar si putardi aplikacia)

Limbi e interfacosqe: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Orar si kalendari thaj kurkesko orari so kerel buti andi jekh HTML file, bi serveroski thaj bi contosqi. Si les dikhimata "shon / kurko / zuma / agenda", kurke pala ISO 8601, evenimentura le fusurenqe zonensa (pe zuralipe Europe/Bucharest), irinipena sar RFC 5545 le vizualo editorosa, alarmuri sar si putardi e pagina, kalkulime sarbe-themutne baxtale zuma e Romaniaqe (thaj le phiravne, anda e Orthodoxo Pasti), importo thaj exporto `.ics`, modelura orarenqe (turnuri, lekcia/laboratoro), kalkulatori e intervalonqo thaj numaripen pale.

![ekranosko dikhipen](screenshot.en.png)

**Aplikacia ani linia:** https://chiuta.github.io/apps/Orar/

## Sar te xasnalyares

- **Phirdipen:** le butonura Aun / ‹ / ›, o than "Zha ka" vaj o klaviatura: `m` `w` `d` `a` (shon, kurko, zuma, agenda), `t` (aun), `n` (neva eveniment), le tiri (zuma pala zuma), `Page Up` / `Page Down` (anglutno vaj dojto shon/kurko/zuma), `Home` / `End` (early/agor e kurkesko), `Enter` (putar e zuma vaj e eveniment), `?` (zhutipe), `Esc` (phand o dialogo).
- **Neva eveniment:** "+ Eveniment". Anav, early/agor vaj sari zuma, fusurenqi zona, than, rakhadipen, kalendari thaj kategoria (e lekhipnaski ranga si alosardi korkori, le kontrastosa AA), alarmuri (diferenca angle o eveniment) thaj irinipen.
- **Irinipen:** sa zuma / sa kurko / sa shon / sa berš, interval, zumi e kurkesqe, "o 2-to marti", "o agorutno paraštuj", "e agorutni zuma e shonesqi", agor pala numero irinipenqo vaj pala data (`COUNT` / `UNTIL`), kheldi datende (`EXDATE`) thaj thode datende (`RDATE`). O editori sikavel le urmatorne 10 irinipena. Kana ruminesa vaj mekhesa, alosares: numa kava irinipen, kava thaj le urmatorne vaj sari seria.
- **Kalendarura:** buteder kalendarura, sako peskra ranga, le phandle/putarde andar o rigutno panel.
- **Baxtale zuma:** e zakonoski lista pala sako berš, le zumenqe bi butiake thaj le efta zumenqe-podurja (numa vaš informacia). Šaj te putares thaj o Orthodoxo kalendari (Duminika Florilor, Joia Mare, Inaltarea thaj aver) thaj te thos peskre zuma bi butiake.
- **Modelura orarenqe:** turnuri 2-2-4, trin turnuri so phiren, lekcia/laboratoro andi zhuvlji/bi zhuvlji kurke; kerena serii evenimenturenqe dži ka jekh agorutni data.
- **Kalkulatori:** zuma maškar duj datas, zuma butiakere (bi le baxtale zumenqe e Romaniaqe, kana kames bi peskre zumenqe bi butiake) thaj thoipen butiakere zumenqo.
- **Importo / exporto:** `.ics` (importo le arakhipnaske duplikatenqe: ichar / pisuv opre / importo thaj pale; exporto sa le kalendarurenqo vaj jekhesqo), kopia `.fff.json`, importo andar CLEPSIDRA, butoni "Chiv e misal" thaj "Mothar sa".
- **Printipen:** o butoni "Printil" (kurko, shon vaj agenda) xasnalyol print CSS bi le rigutne panelurengo.
- **Alarmuri:** dikh tele, ando kotor e limitenqo.

## Alarmuri kana si phandli e aplikacia: verificime limita thaj alternativa

Vaš alarmuri vi kana si phandlo o Orar: exportin o kalendari sar .ics (le alarmuri si pisime ando file sar VALARM) thaj importin les ando kalendari e telefonosko vaj e kompjuterosko, savo šaj te bašavel len kana o Orar na kerel buti. Le planuime avizuri e brauzereske nai (Chrome mekhlja o Notification Triggers API), thaj le push avizuri mangen jekh server so o Orar naj les.

Le avizuri e sistemosqe džan prekal o Service Worker kana controlil e pagina (trubul pe Android) thaj aver drom direkt andar o tab; ande duj cazuri numa sar si putardo o Orar, vi ando fundal.

Izvora: [Notification Triggers API — development has ended](https://developer.chrome.com/docs/web-platform/notification-triggers) thaj [Periodic Background Sync — installed apps only, frequency decided by the browser, not the app](https://developer.chrome.com/docs/capabilities/periodic-background-sync). Gadja o Orar šaj te del avizo numa sar si putardo; o Service Worker so si les kerel numa buti offline.

## So NA kerel, thaj limiti

- **Le alarmuri bašaven numa sar si putardo o tab e Orareske** (jekh zuvuz kerdo le WebAudio-sa thaj, numa te achhes ververdar, jekh avizo e brauzereske). **Naj alarmuri kana si phandli e aplikacia, vi te instalines la sar PWA**: bi avizosko server, jekh lokalo file na šaj te jagarel korkoro peske. Kana cherdes pale, le alarmuri so našti sas kana sas phandlo si sikado ande jekh informativo banner, bi zuvuzeske.
- Le baxtale zuma thaj le zuma bi butiake si **kalkulime vaš informacia thaj naj oficialo izvori**. E oficialo lista si adaj ando zakon thaj ande le Hotarari e Guvernosqe (dino zuma bi butiake, zuma-podurja). Kontrolin len adaj angla sako hotarari.
- Na sinkronizil maškar aparatura thaj na abonil ka kalendarura ani linia (na kerel ni jekh kerdipen ani rrjeta). Xasnalyar exporto/importo `.ics` vaj `.fff.json`.
- Na bičhavel kamutne: le than `ATTENDEE` / `ORGANIZER` andar le importime file na dikhen pen (lengo numero si phendo). `VTODO`, `VJOURNAL` thaj le evenimentura anulime na importinen pe.
- Irinipena: si suporto vaš `FREQ` DAILY/WEEKLY/MONTHLY/YEARLY, `INTERVAL`, `BYDAY` (le pozitiensa, sar `-1FR`), `BYMONTHDAY`, `BYMONTH`, `BYSETPOS`, `WKST`, `COUNT`, `UNTIL`, `EXDATE`, `RDATE`. `BYHOUR`, `BYMINUTE`, `BYWEEKNO`, `BYYEARDAY`, `HOURLY`/`MINUTELY`/`SECONDLY` na dikhen pen ando importo, le avertismentosa. Mai zurale regule ačhon te ruminen sar lekhipen (`RRULE` kolo).
- Le evenimentura ande jekh ora so naj (e xasnalyaripen e fusurenqo orako) si thode le diferencasa so sas angla o xasnalyaripen; ande jekh ora bi sigurimaske (xasnalyaripen e ivendesko orako) lyol pe o anglutno. Le evenimentura "phirdine" (bi fusurenqi zona) ačhon ando isto lokalo ora.
- `DTSTART` si sempre o anglutno, sar ando RFC 5545, vi te na kerel pe le regulaha.
- Le fusurenqe zone andi `VTIMEZONE` so naj anava IANA si thode pe regule le IANA zonaha, aver drom ačhon jekh sabilo diferenca. O exporto kerel `VTIMEZONE` andar le xasnalyaripena e brauzereske (valabile vaš o interval le evenimenturengo).
- Importo andar CLEPSIDRA: lel o orari (ključi `clepsidra.schedule`: `{"weekday":[{"start":"HH:MM","end":"HH:MM","cat":"somn"}],"weekend":[…]}`) thaj le numaripena pale (`clepsidra.events`: `[{"name":"…","ts":ms}]`). O direkto genpen andar o brauzeri kerel buti numa te CLEPSIDRA kerdja buti ando isto origin; aver drom o JSON si chivdo ando dialogo. CLEPSIDRA na ruminel pe.
- Mesurime performanca: jekh file `.ics` le 1,2 MB le 5000 evenimenturenqo importinel pe ande nesave sekundi, thaj o desenyo lel mai cinore sar 150 ms; pala nesave desenge mi evenimentura, e limita si `localStorage` (≈5 MB).

## Privatnicia

Kerel buti lokalo thaj ni sa na bičhavel. Le datele (evenimentura, kalendarura, setingurja) ačhon ando `localStorage`, ando tiro brauzeri, le prefixosa `fff.orar.`. Naj analitika, cookie vaj kerdipena ani rrjeta (CSP `connect-src 'none'`). Le avizuri e brauzereske si manglo numa te ma pre le butoni ande Setingurja ververdar.

## Formati

- **Importo `.ics`** (RFC 5545): `VEVENT`, `VTIMEZONE` (bazno), `RRULE`, `EXDATE`, `RDATE`, `RECURRENCE-ID`, `VALARM`, `LOCATION`, `CATEGORIES`, `DURATION`, `DTSTART;VALUE=DATE`, `TZID` (anava IANA, anava Windows, prefixo `/mozilla.org/…`, `X-LIC-LOCATION`), rjadura phandle, escape, UTF-8 (le BOM) vaj windows-1252, agora e rjadurenqe CRLF vaj LF. Verificime le file ande stilo Google Calendar, Outlook thaj Thunderbird.
- **Exporto `.ics`:** stabilo `UID`, `DTSTAMP`, phandipen ke 75 bajti bi te phagel le semnuri UTF-8, `VTIMEZONE`, `VALARM`, evenimentura ruminde sar `RECURRENCE-ID`. O file si sikavno sar o isto ande le exporturja pala jekh avreste.
- **Kopia `.fff.json`:** `{"format":"fff-bundle","schema":1,"app":"orar","version":"1.0.0","updated":"2026-10-14","data":{…}}`.

## Tehnikano

- Jekh `index.html`, bi avre bibliotek, bi `eval` thaj bi handleri andar o kod. CSP: `default-src 'none'; script-src 'sha256-…'` (o hash e scriptosko), `style-src 'unsafe-inline'` (le dinamikane stilurja e evenimenturenqe rangenqe), `img-src`/`media-src data: blob:` thaj `worker-src blob:` (numa vaš te xasnalyares le file kerde lokalo), `connect-src 'none'`.
- O motori e irinipenqo kerel buti pe e ora e murosqi e fusurenqe zonakoro e evenimentosqi thaj ruminel ando fusurenqi zona e dikhipnaskoro le `Intl.DateTimeFormat` (vi DST). Orthodoxo Pasti: algoritmo Meeus (Juliano kalendari), ruminlo ando Gregoriano.
- Testurja: `node tests/test.mjs` (Playwright, Chromium, rrjeta phandli). Lena 2024–2035 Pasti thaj baxtale zuma, 420 regule RRULE sikade le `python-dateutil`-esa (anglal kalkulimo oraklo ando `tests/oracle_rrule.json`), irinipena ande shona le 31 zumenqe, bershesko bišto thaj DST, `.ics` round-trip le file realistike, nezavisimo verificipen e exportoske (jekh parseri ghelo sikavel ando test, thaj `tests/ics_check.py` le `icalendar` thaj `dateutil`, opcionalo), 5000 evenimentura, o interfaco ande 8 limbi, axe-core, orizontalo pherdipen, printipen, temi.

## Trito rig

Naj les kod andar trito rig. Le testurja xasnalyaren Playwright, axe-core (thodo numa ande testurja) thaj, opcionalo, `icalendar` thaj `python-dateutil` (BSD) vaš nezavisime verificipena.

## Prevodurja

E romanyi si e referenca limba. E anglicko si lekhardi uki jekhetane le romanyasa, numa naj verificime le manušestar savo vakjarel la sar peski; **e francuzitiko, italiano, španyolo, portugalo, ungaritko thaj germano si prevodurja le mašinaqe, na verificime le manušenqe save vakjaren len sar penqe.** Le koreturja si pasande.

## Licenca

Licenca: MIT — dikh o file `LICENSE` ando koren e depozitoskoro.

## Istoria

- 2.1.0 — 2026-10-27: le avizuri e sistemosqe džan prekal o Service Worker kana controlil e pagina (trubul pe Android), le `new Notification` sar rezerva; e limita pala alarmuri kana si phandli e aplikacia si dokumentime, le alternativa `.ics`/VALARM; Statusi/Offline.
- 2.0.0 — 2026-10-26: "Rode jekh interval ora" (fusurenqe zone, baxtale zuma, kalendari zuralo) thaj kamutne `.ics`.
- 1.0.0 — 2026-10-14: e anglutni versia.
