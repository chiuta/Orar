# Orar

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

**Versio:** 2.3.3 · **Ultima renovatio:** 2026-11-22

**Status:** stabilis · **Sine retiaculo:** plene (monitiones et notificationes tantum dum applicatio aperta est)

Linguae interfaciei: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Orar est calendarium et tabula hebdomadalis, quae in uno tantum fasciculo HTML operatur, sine servo et sine ratione. Habet species menstruas / hebdomadales / cotidianas / ordinis diei, hebdomades ISO 8601, eventa cum zonis horariis (Europe/Bucharest ex defectu), repetitiones ad morem RFC 5545 cum editore visuali, monitiones dum tabella aperta est, dies festos publicos Romaniae computatos (etiam mobiles, a Pascha orthodoxo), importationem et exportationem `.ics`, exemplaria horariorum (vices, lectio/laboratorium), calculatorium intervallorum et numerationem retrorsum.

![screenshot](screenshot.en.png)

**Applicatio viva:** https://chiuta.github.io/apps/Orar/

## Quomodo adhibeatur

- **Navigatio:** claves Hodie / ‹ / ›, campus «Ire ad» vel tabulatum clavium: `m` `w` `d` `a` (mensis, hebdomas, dies, ordo diei), `t` (hodie), `n` (novum eventum), sagittae (dies post diem), `Page Up` / `Page Down` (mensis/hebdomas/dies prior vel sequens), `Home` / `End` (initium/finis hebdomadis), `Enter` (diem vel eventum aperire), `?` (auxilium), `Esc` (dialogum claudere).
- **Novum eventum:** «+ Eventum». Titulus, initium/finis vel totus dies, zona horaria, locus, descriptio, calendarium et categoria (color textus sponte eligitur, cum contrasto AA), monitiones (intervallum ante eventum) et repetitio.
- **Repetitio:** cotidie / hebdomadatim / menstrue / annuatim, intervallum, dies hebdomadis, «secundus dies Martis», «ultimus dies Veneris», «ultimus dies mensis», finis numero occurrentiarum vel die (`COUNT` / `UNTIL`), dies exclusi (`EXDATE`) et dies additi (`RDATE`). Editor decem proximas occurrentias ostendit. Cum edis vel deles, eligis: hanc occurrentiam tantum, hanc et sequentes, vel totam seriem.
- **Calendaria:** plura calendaria, singula suo colore, quae e tabula laterali accenduntur/exstinguuntur.
- **Dies festi:** index legalis cuiusvis anni, cum diebus feriatis et possibilibus diebus pontis (ad informationem tantum). Calendarium orthodoxum quoque accendi potest (Dominica Palmarum, Feria Quinta Sancta, Ascensio, etc.) et dies feriati proprii addi.
- **Exemplaria horariorum:** vices 2-2-4, tres vices rotantes, lectio/laboratorium in hebdomadibus paribus/imparibus; series eventorum usque ad diem finalem generant.
- **Calculatorium:** dies inter duas dies, dies laborales (sine diebus festis publicis Romaniae, ad libitum sine diebus feriatis tuis) et additio dierum laborandi.
- **Importatio / exportatio:** `.ics` (importatio cum detectione duplicatorum: omittere / superscribere / nihilominus importare; exportatio pro omnibus calendariis vel pro uno), exemplar subsidiarium `.fff.json`, importatio ex CLEPSIDRA, clavis «Exemplum onerare» et «Omnia delere».
- **Impressio:** clavis «Imprimere» (hebdomas, mensis vel ordo diei) CSS impressionis sine tabulis lateralibus adhibet.
- **Monitiones:** vide infra, sub limitibus.

## Monitiones cum applicatione clausa: limes comprobatus et alternativa

Pro monitionibus etiam cum Orar clausum est: calendarium ut .ics exporta (monitiones in fasciculo ut VALARM scribuntur) et in calendarium telephoni vel computatri tui importa, quod eas sonare potest dum Orar non operatur. Notificationes navigatri ad tempus statutum non praesto sunt (Chrome Notification Triggers API reliquit), notificationes autem push servum requirunt, quem Orar non habet.

Notificationes systematis per Service Worker transeunt cum is paginam regit (necessarium in Android), alioquin directe e tabella; utroque casu tantum dum Orar apertum est, etiam in tergo.

Fontes: [Notification Triggers API — evolutio finita est](https://developer.chrome.com/docs/web-platform/notification-triggers) et [Periodic Background Sync — tantum applicationibus installatis, frequentiam navigator decernit, non applicatio](https://developer.chrome.com/docs/capabilities/periodic-background-sync). Itaque Orar notificare potest tantum dum apertum est; Service Worker exstans solum operationi sine retiaculo servit.

## Quid NON faciat, et limites

- **Monitiones sonant tantum dum tabella Orar aperta est** (sonus per WebAudio genitus et, tantum si expresse accipis, notificatio navigatri). **Monitiones non sunt cum applicatio clausa est, ne si eam ut PWA installaveris quidem**: sine servo notificationum, fasciculus localis se ipse excitare non potest. In reinitio, monitiones dum clausum erat praetermissae in vexillo informativo apparent, sine sono.
- Dies festi et feriati **ad informationem tantum computantur nec fons officialis sunt**. Index officialis is est qui in legibus et in decretis Gubernii (dies feriati concessi, dies pontis) continetur. Eos ibi ante quamlibet decisionem inspice.
- Inter instrumenta non synchronizat nec calendariis interretialibus subscribit (nullas vocationes retis facit). Exportatione/importatione `.ics` vel `.fff.json` utere.
- Invitationes non mittit: campi `ATTENDEE` / `ORGANIZER` in fasciculis importatis neglectui sunt (eorum numerus refertur). `VTODO`, `VJOURNAL` et eventa cancellata non importantur.
- Repetitiones: sustinentur `FREQ` DAILY/WEEKLY/MONTHLY/YEARLY, `INTERVAL`, `BYDAY` (cum positionibus, e.g. `-1FR`), `BYMONTHDAY`, `BYMONTH`, `BYSETPOS`, `WKST`, `COUNT`, `UNTIL`, `EXDATE`, `RDATE`. `BYHOUR`, `BYMINUTE`, `BYWEEKNO`, `BYYEARDAY`, `HOURLY`/`MINUTELY`/`SECONDLY` in importatione neglegentur, cum admonitione. Regulae magis complexae ut textus editabiles manent (`RRULE` crudum).
- Eventa hora non existente (transitus ad tempus aestivum) per differentiam ante transitum valentem moventur; hora ambigua (transitus ad tempus hibernum) prima occurrentia sumitur. Eventa «fluitantia» (sine zona horaria) eadem hora locali manent.
- `DTSTART` semper est prima occurrentia, ut in RFC 5545, etiam si regulae non congruit.
- Zonae horariae in `VTIMEZONE`, quae nomina IANA non sunt, per regulas cum zona IANA comparantur, alioquin differentia fixa fiunt. Exportatio `VTIMEZONE` ex transitibus navigatri generat (valida pro spatio eventorum).
- Importatio ex CLEPSIDRA: horarium accipit (clavis `clepsidra.schedule`: `{"weekday":[{"start":"HH:MM","end":"HH:MM","cat":"somn"}],"weekend":[…]}`) et numerationes retrorsum (`clepsidra.events`: `[{"name":"…","ts":ms}]`). Lectio directa e navigatro operatur tantum si CLEPSIDRA in eadem origine cucurrit; alioquin JSON in dialogum inseritur. CLEPSIDRA non mutatur.
- Efficacitas mensurata: fasciculus `.ics` 1,2 MB cum 5000 eventis intra paucas secundas importatur, et redditiones minus quam 150 ms durant; ultra aliquot decem milia eventorum, `localStorage` (≈5 MB) limes fit.

## Secretum

Localiter operatur nec quicquam mittit. Data (eventa, calendaria, optiones) in `localStorage` manent, in navigatro tuo, cum praefixo `fff.orar.`. Nullae analyses, crustula (cookies) nec petitiones retis sunt (CSP `connect-src 'none'`). Notificationes navigatri petuntur tantum si clavem in Optionibus expresse premis.

## Formae

- **Importatio `.ics`** (RFC 5545): `VEVENT`, `VTIMEZONE` (fundamentale), `RRULE`, `EXDATE`, `RDATE`, `RECURRENCE-ID`, `VALARM`, `LOCATION`, `CATEGORIES`, `DURATION`, `DTSTART;VALUE=DATE`, `TZID` (nomina IANA, nomina Windows, praefixum `/mozilla.org/…`, `X-LIC-LOCATION`), lineae plicatae, sequentiae effugii, UTF-8 (cum BOM) vel windows-1252, fines linearum CRLF vel LF. Comprobata cum fasciculis ad morem Google Calendar, Outlook et Thunderbird.
- **Exportatio `.ics`:** `UID` stabile, `DTSTAMP`, plicatio ad 75 octetos sine fractione signorum UTF-8, `VTIMEZONE`, `VALARM`, occurrentiae mutatae ut `RECURRENCE-ID`. Fasciculus in exportationibus successivis idem est.
- **Exemplar subsidiarium `.fff.json`:** `{"format":"fff-bundle","schema":1,"app":"orar","version":"1.0.0","updated":"2026-10-14","data":{…}}`.

## Technica

- Unum `index.html`, sine bibliothecis externis, sine `eval` et sine tractatoribus inline. CSP: `default-src 'none'; script-src 'sha256-…'` (haesum scripti), `style-src 'unsafe-inline'` (stili dynamici colorum eventorum), `img-src`/`media-src data: blob:` et `worker-src blob:` (tantum ad fasciculos localiter genitos deponendos), `connect-src 'none'`.
- Machina repetitionum in tempore parietis zonae horariae eventi operatur et in zonam horariam exhibitionis per `Intl.DateTimeFormat` convertit (cum DST). Pascha orthodoxum: algorithmus Meeus (calendarium Iulianum) in Gregorianum conversus.
- Probationes: `node tests/test.mjs` (Playwright, Chromium, rete obstructum). Pascha et dies festos 2024–2035 complectuntur, 420 regulas RRULE cum `python-dateutil` comparatas (oraculum ante computatum in `tests/oracle_rrule.json`), repetitiones in mensibus 31 dierum, annum bissextilem et DST, `.ics` round-trip cum fasciculis realibus, validationem exportationis independentem (parser separatim in probatione scriptus, praeterea `tests/ics_check.py` cum `icalendar` et `dateutil`, facultativum), 5000 eventa, interfaciem in 8 linguis, axe-core, redundantiam horizontalem (overflow), impressionem, themata.

## Tertiae partes

Nullum codicem tertiarum partium continet. Probationes Playwright, axe-core (tantum in probationibus iniectum) et, facultative, `icalendar` et `python-dateutil` (BSD) ad inspectiones independentes adhibent.

## Translationes

Lingua Romanica est lingua referentiae. Anglica una cum Romanica scripta est, sed ab indigena non comprobata; **Francogallica, Italica, Hispanica, Lusitana, Hungarica et Germanica translationes machinales sunt, ab indigenis non comprobatae.** Correctiones gratae sunt.

## Licentia

Licentia: MIT — vide fasciculum `LICENSE` in radice repositorii.

## Historia

- 2.1.0 — 2026-10-27: notificationes systematis per Service Worker transeunt cum is paginam regit (necessarium in Android), cum subsidio `new Notification`; limes monitionum cum applicatione clausa documentatus est, cum alternativa `.ics`/VALARM; Status/Sine retiaculo.
- 2.0.0 — 2026-10-26: «Spatium temporis invenire» (zonae horariae, dies festi, calendarium occupatum) et invitationes `.ics`.
- 1.0.0 — 2026-10-14: prima versio.
