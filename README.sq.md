# Orar

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 2.3.3 · **Përditësimi i fundit:** 2026-11-22

**Statusi:** i qëndrueshëm · **Jashtë linje:** i plotë (alarmet dhe njoftimet vetëm kur aplikacioni është i hapur)

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Orar është një kalendar dhe orar javor që funksionon në një skedar të vetëm HTML, pa server dhe pa llogari. Ka pamje mujore / javore / ditore / axhende, javë ISO 8601, ngjarje me zona kohore (Europe/Bucharest si parazgjedhje), përsëritje në stilin RFC 5545 me redaktues vizual, alarme kur skeda është e hapur, festa zyrtare rumune të llogaritura (përfshirë ato lëvizëse, nga Pashka ortodokse), importim dhe eksportim `.ics`, modele orarësh (turne, ligjëratë/laborator), llogaritës intervalesh dhe numërim mbrapsht.

![screenshot](screenshot.en.png)

**Aplikacioni live:** https://chiuta.github.io/apps/Orar/

## Si përdoret

- **Lundrimi:** butonat Sot / ‹ / ›, fusha «Shko te» ose tastiera: `m` `w` `d` `a` (muaji, java, dita, axhenda), `t` (sot), `n` (ngjarje e re), shigjetat (ditë pas dite), `Page Up` / `Page Down` (muaji/java/dita e mëparshme ose e ardhshme), `Home` / `End` (fillimi/fundi i javës), `Enter` (hap ditën ose ngjarjen), `?` (ndihmë), `Esc` (mbyll dritaren e dialogut).
- **Ngjarje e re:** «+ Ngjarje». Titulli, fillimi/mbarimi ose gjithë ditën, zona kohore, vendi, përshkrimi, kalendari dhe kategoria (ngjyra e tekstit zgjidhet automatikisht, me kontrast AA), alarmet (zhvendosje përpara ngjarjes) dhe përsëritja.
- **Përsëritja:** ditore / javore / mujore / vjetore, intervali, ditët e javës, «e marta e dytë», «e premtja e fundit», «dita e fundit e muajit», mbarim me numër përsëritjesh ose me datë (`COUNT` / `UNTIL`), data të përjashtuara (`EXDATE`) dhe data të shtuara (`RDATE`). Redaktuesi tregon 10 paraqitjet e ardhshme. Kur redaktoni ose fshini zgjidhni: vetëm këtë paraqitje, këtë dhe të tjerat pas saj, ose gjithë serinë.
- **Kalendarët:** disa kalendarë, secili me ngjyrën e vet, që aktivizohen/çaktivizohen nga paneli anësor.
- **Festat:** lista ligjore për çdo vit, me ditët e pushimit dhe ditët e mundshme «urë» (vetëm informuese). Mund të aktivizohet edhe një kalendar ortodoks (e Diela e Pëllumbave, e enjtja e madhe, Ngjitja etj.) dhe të shtohen ditët tuaja të pushimit.
- **Modelet e orareve:** turne 2-2-4, tri turne rrotulluese, ligjëratë/laborator në javë çift/tek; ato gjenerojnë seri ngjarjesh deri në një datë mbarimi.
- **Llogaritësi:** ditë ndërmjet dy datave, ditë pune (pa festat zyrtare rumune, opsionalisht pa ditët tuaja të pushimit) dhe shtim ditësh pune.
- **Importim / eksportim:** `.ics` (importim me zbulim dublikatash: kapërce / mbishkruaj / importo gjithsesi; eksportim për të gjithë kalendarët ose për një), kopje rezervë `.fff.json`, importim nga CLEPSIDRA, një buton «Ngarko shembull» dhe «Fshi gjithçka».
- **Printimi:** butoni «Printo» (javë, muaj ose axhendë) përdor një CSS printimi pa panele anësore.
- **Alarmet:** shih më poshtë, te kufizimet.

## Alarmet me aplikacionin të mbyllur: kufizim i verifikuar dhe alternativë

Për alarme edhe kur Orar është i mbyllur: eksportoni kalendarin si .ics (alarmet shkruhen në skedar si VALARM) dhe importojeni në kalendarin e telefonit ose kompjuterit tuaj, i cili mund t'i bëjë të bien ndërkohë që Orar nuk është në punë. Njoftimet e planifikuara të shfletuesit nuk ofrohen (Chrome e braktisi Notification Triggers API), ndërsa njoftimet push kërkojnë një server që Orar nuk e ka.

Njoftimet e sistemit kalojnë përmes Service Worker kur ai kontrollon faqen (e detyrueshme në Android) dhe përndryshe drejtpërdrejt nga skeda; në të dyja rastet vetëm kur Orar është i hapur, edhe në sfond.

Burimet: [Notification Triggers API — zhvillimi ka përfunduar](https://developer.chrome.com/docs/web-platform/notification-triggers) dhe [Periodic Background Sync — vetëm për aplikacionet e instaluara, frekuencën e vendos shfletuesi, jo aplikacioni](https://developer.chrome.com/docs/capabilities/periodic-background-sync). Pra Orar mund të njoftojë vetëm kur është i hapur; Service Worker ekzistues shërben vetëm për funksionimin jashtë linje.

## Çfarë NUK bën, dhe kufizimet

- **Alarmet bien vetëm kur skeda e Orar është e hapur** (një tingull i gjeneruar me WebAudio dhe, vetëm nëse e pranoni shprehimisht, një njoftim i shfletuesit). **Nuk ka alarme kur aplikacioni është i mbyllur, as nëse e instaloni si PWA**: pa një server njoftimesh, një skedar lokal nuk mund ta zgjojë vetveten. Në rinisje, alarmet e humbura gjatë kohës që ishte i mbyllur shfaqen në një banderolë informuese, pa tingull.
- Festat dhe ditët e pushimit **llogariten vetëm për informim dhe nuk janë burim zyrtar**. Lista zyrtare është ajo në legjislacion dhe në vendimet e Qeverisë (ditë pushimi të dhëna, ditë «urë»). Kontrollojini atje përpara çdo vendimi.
- Nuk sinkronizon mes pajisjeve dhe nuk abonohet në kalendarë online (nuk bën asnjë thirrje rrjeti). Përdorni eksportimin/importimin `.ics` ose `.fff.json`.
- Nuk dërgon ftesa: fushat `ATTENDEE` / `ORGANIZER` në skedarët e importuar shpërfillen (numri i tyre raportohet). `VTODO`, `VJOURNAL` dhe ngjarjet e anuluara nuk importohen.
- Përsëritjet: mbështeten `FREQ` DAILY/WEEKLY/MONTHLY/YEARLY, `INTERVAL`, `BYDAY` (me pozicione, p.sh. `-1FR`), `BYMONTHDAY`, `BYMONTH`, `BYSETPOS`, `WKST`, `COUNT`, `UNTIL`, `EXDATE`, `RDATE`. `BYHOUR`, `BYMINUTE`, `BYWEEKNO`, `BYYEARDAY`, `HOURLY`/`MINUTELY`/`SECONDLY` shpërfillen gjatë importimit, me një paralajmërim. Rregullat më komplekse mbeten të redaktueshme si tekst (`RRULE` e papërpunuar).
- Ngjarjet në një orë që nuk ekziston (kalimi në orën verore) zhvendosen sipas zhvendosjes që ishte në fuqi përpara kalimit; në një orë të dykuptimtë (kalimi në orën dimërore) merret paraqitja e parë. Ngjarjet «lundruese» (pa zonë kohore) mbeten në të njëjtën orë lokale.
- `DTSTART` është gjithmonë paraqitja e parë, si në RFC 5545, edhe nëse nuk përputhet me rregullin.
- Zonat kohore në `VTIMEZONE` që nuk janë emra IANA përputhen sipas rregullave me një zonë IANA, përndryshe bëhen zhvendosje fikse. Eksportimi gjeneron `VTIMEZONE` nga kalimet e shfletuesit (e vlefshme për intervalin e ngjarjeve).
- Importimi nga CLEPSIDRA: pranon orarin (çelësi `clepsidra.schedule`: `{"weekday":[{"start":"HH:MM","end":"HH:MM","cat":"somn"}],"weekend":[…]}`) dhe numërimet mbrapsht (`clepsidra.events`: `[{"name":"…","ts":ms}]`). Leximi i drejtpërdrejtë nga shfletuesi funksionon vetëm nëse CLEPSIDRA ka punuar në të njëjtën origjinë; përndryshe JSON ngjitet në dialog. CLEPSIDRA nuk modifikohet.
- Performanca e matur: një skedar `.ics` 1,2 MB me 5000 ngjarje importohet për disa sekonda, dhe vizatimet zgjasin më pak se 150 ms; përtej disa dhjetëra mijë ngjarjesh, `localStorage` (≈5 MB) bëhet kufiri.

## Privatësia

Funksionon lokalisht dhe nuk dërgon asgjë. Të dhënat (ngjarjet, kalendarët, cilësimet) qëndrojnë në `localStorage`, në shfletuesin tuaj, me parashtesën `fff.orar.`. Nuk ka analitikë, cookies apo kërkesa rrjeti (CSP `connect-src 'none'`). Njoftimet e shfletuesit kërkohen vetëm nëse shtypni shprehimisht butonin te Cilësimet.

## Formatet

- **Importimi `.ics`** (RFC 5545): `VEVENT`, `VTIMEZONE` (bazë), `RRULE`, `EXDATE`, `RDATE`, `RECURRENCE-ID`, `VALARM`, `LOCATION`, `CATEGORIES`, `DURATION`, `DTSTART;VALUE=DATE`, `TZID` (emra IANA, emra Windows, parashtesa `/mozilla.org/…`, `X-LIC-LOCATION`), rreshta të palosur, karaktere ikjeje, UTF-8 (me BOM) ose windows-1252, mbarime rreshtash CRLF ose LF. Verifikuar me skedarë në stilin e Google Calendar, Outlook dhe Thunderbird.
- **Eksportimi `.ics`:** `UID` i qëndrueshëm, `DTSTAMP`, palosje në 75 bajte pa thyer karakteret UTF-8, `VTIMEZONE`, `VALARM`, paraqitje të ndryshuara si `RECURRENCE-ID`. Skedari është identik në eksportime të njëpasnjëshme.
- **Kopja rezervë `.fff.json`:** `{"format":"fff-bundle","schema":1,"app":"orar","version":"1.0.0","updated":"2026-10-14","data":{…}}`.

## Teknike

- Një `index.html` i vetëm, pa bibliotekë të jashtme, pa `eval` dhe pa trajtues inline. CSP: `default-src 'none'; script-src 'sha256-…'` (hashi i skriptit), `style-src 'unsafe-inline'` (stilet dinamike të ngjyrave të ngjarjeve), `img-src`/`media-src data: blob:` dhe `worker-src blob:` (vetëm për shkarkimin e skedarëve të gjeneruar lokalisht), `connect-src 'none'`.
- Motori i përsëritjeve punon në kohën e murit të zonës kohore të ngjarjes dhe konverton në zonën kohore të shfaqjes me `Intl.DateTimeFormat` (përfshirë DST). Pashka ortodokse: algoritmi i Meeus (kalendari julian) i konvertuar në gregorian.
- Testet: `node tests/test.mjs` (Playwright, Chromium, rrjeti i bllokuar). Ato mbulojnë Pashkën dhe festat 2024–2035, 420 rregulla RRULE të krahasuara me `python-dateutil` (orakull i llogaritur paraprakisht te `tests/oracle_rrule.json`), përsëritjet në muaj me 31 ditë, vitin e bisektë dhe DST, `.ics` round-trip me skedarë realistë, verifikim të pavarur të eksportit (një parser i shkruar veçmas në test, plus `tests/ics_check.py` me `icalendar` dhe `dateutil`, opsional), 5000 ngjarje, ndërfaqen në 8 gjuhë, axe-core, tejkalimin horizontal (overflow), printimin, temat.

## Palë të treta

Nuk përmban kod palësh të treta. Testet përdorin Playwright, axe-core (i injektuar vetëm në teste) dhe, opsionalisht, `icalendar` dhe `python-dateutil` (BSD) për kontrolle të pavarura.

## Përkthimet

Rumanishtja është gjuha e referencës. Anglishtja është shkruar bashkë me rumanishten, por nuk është verifikuar nga një folës amtar; **frëngjishtja, italishtja, spanjishtja, portugalishtja, hungarishtja dhe gjermanishtja janë përkthime automatike, të paverifikuara nga folës amtarë.** Korrigjimet mirëpriten.

## Licenca

Licenca: MIT — shih skedarin `LICENSE` në rrënjën e depos.

## Historiku

- 2.1.0 — 2026-10-27: njoftimet e sistemit kalojnë përmes Service Worker kur ai kontrollon faqen (e detyrueshme në Android), me rezervë `new Notification`; kufizimi i alarmeve me aplikacionin të mbyllur është dokumentuar, me alternativën `.ics`/VALARM; Statusi/Jashtë linje.
- 2.0.0 — 2026-10-26: «Gjej një hapësirë kohore» (zona kohore, festa, kalendar i zënë) dhe ftesa `.ics`.
- 1.0.0 — 2026-10-14: versioni i parë.
