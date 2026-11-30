# Orar

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 2.3.3 · **Poslední aktualizace:** 22. listopadu 2026

**Stav:** stabilní · **Offline:** úplně (alarmy a upozornění pouze při otevřené aplikaci)

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Orar je kalendář a týdenní rozvrh, který běží v jediném souboru HTML, bez serveru a bez účtu. Má zobrazení měsíc / týden / den / agenda, týdny podle ISO 8601, události s časovými pásmy (výchozí Europe/Bucharest), opakování ve stylu RFC 5545 s vizuálním editorem, alarmy při otevřené kartě, vypočtené rumunské státní svátky (včetně pohyblivých, od pravoslavných Velikonoc), import a export `.ics`, šablony rozvrhů (směny, přednáška/laboratoř), kalkulačku intervalů a odpočet.

![screenshot](screenshot.en.png)

**Aplikace online:** https://chiuta.github.io/apps/Orar/

## Jak ji používat

- **Navigace:** tlačítka Dnes / ‹ / ›, pole „Přejít na“ nebo klávesnice: `m` `w` `d` `a` (měsíc, týden, den, agenda), `t` (dnes), `n` (nová událost), šipky (den po dni), `Page Up` / `Page Down` (předchozí nebo následující měsíc/týden/den), `Home` / `End` (začátek/konec týdne), `Enter` (otevře den nebo událost), `?` (nápověda), `Esc` (zavře dialog).
- **Nová událost:** „+ Událost“. Název, začátek/konec nebo celý den, časové pásmo, místo, popis, kalendář a kategorie (barva textu se vybírá automaticky, s kontrastem AA), alarmy (posun před událostí) a opakování.
- **Opakování:** denně / týdně / měsíčně / ročně, interval, dny v týdnu, „2. úterý“, „poslední pátek“, „poslední den v měsíci“, ukončení podle počtu opakování nebo data (`COUNT` / `UNTIL`), vyloučená data (`EXDATE`) a přidaná data (`RDATE`). Editor zobrazuje dalších 10 výskytů. Při úpravě nebo mazání si vyberete: pouze tento výskyt, tento a následující, nebo celou sérii.
- **Kalendáře:** více kalendářů, každý s barvou, zapínatelných/vypínatelných z postranního panelu.
- **Svátky:** zákonný seznam pro libovolný rok, se dny volna a možnými překlenovacími dny (pouze informativně). Lze také zapnout pravoslavný kalendář (Květná neděle, Zelený čtvrtek, Nanebevstoupení atd.) a přidat vlastní dny volna.
- **Šablony rozvrhů:** směny 2-2-4, tři střídavé směny, přednáška/laboratoř v sudých/lichých týdnech; vytvářejí série událostí až do koncového data.
- **Kalkulačka:** dny mezi dvěma daty, pracovní dny (bez rumunských státních svátků, volitelně i bez vlastních dnů volna) a přičtení pracovních dnů.
- **Import / export:** `.ics` (import s detekcí duplicit: přeskočit / přepsat / přesto importovat; export pro všechny kalendáře nebo pro jeden), záložní kopie `.fff.json`, import z CLEPSIDRA, tlačítko „Načíst příklad“ a „Smazat vše“.
- **Tisk:** tlačítko „Tisk“ (týden, měsíc nebo agenda) používá tiskové CSS bez postranních panelů.
- **Alarmy:** viz níže, v části o omezeních.

## Alarmy se zavřenou aplikací: ověřené omezení a alternativa

Chcete-li alarmy i tehdy, když je Orar zavřený: exportujte kalendář jako .ics (alarmy se do souboru zapisují jako VALARM) a importujte jej do kalendáře ve svém telefonu nebo počítači, který je může spustit, i když Orar neběží. Naplánovaná upozornění prohlížeče nejsou dostupná (Chrome opustil Notification Triggers API) a push upozornění vyžadují server, který Orar nemá.

Systémová upozornění jdou přes Service Worker, když řídí stránku (vyžadováno na Androidu), a jinak přímo z karty; v obou případech pouze při otevřeném Orar, i na pozadí.

Zdroje: [Notification Triggers API — vývoj byl ukončen](https://developer.chrome.com/docs/web-platform/notification-triggers) a [Periodic Background Sync — pouze nainstalované aplikace, frekvenci určuje prohlížeč, nikoli aplikace](https://developer.chrome.com/docs/capabilities/periodic-background-sync). Orar tedy může upozorňovat pouze při otevření; stávající Service Worker slouží pouze k offline provozu.

## Co NEDĚLÁ a omezení

- **Alarmy zvoní pouze při otevřené kartě Orar** (zvuk generovaný pomocí WebAudio a, pouze pokud to výslovně přijmete, upozornění prohlížeče). **Žádné alarmy, když je aplikace zavřená, ani když ji nainstalujete jako PWA**: bez serveru upozornění se místní soubor nemůže sám probudit. Při opětovném spuštění se alarmy zmeškané během zavření zobrazí v informativním pruhu, bez zvuku.
- Svátky a dny volna jsou **vypočteny pouze informativně a nejsou oficiálním zdrojem**. Oficiální seznam je ten v legislativě a v rozhodnutích vlády (udělené dny volna, překlenovací dny). Před jakýmkoli rozhodnutím si je tam ověřte.
- Nesynchronizuje se mezi zařízeními a neodebírá online kalendáře (neprovádí žádná síťová volání). Použijte export/import `.ics` nebo `.fff.json`.
- Neodesílá pozvánky: pole `ATTENDEE` / `ORGANIZER` v importovaných souborech se ignorují (jejich počet se hlásí). `VTODO`, `VJOURNAL` a zrušené události se neimportují.
- Opakování: podporovány jsou `FREQ` DAILY/WEEKLY/MONTHLY/YEARLY, `INTERVAL`, `BYDAY` (s pozicemi, např. `-1FR`), `BYMONTHDAY`, `BYMONTH`, `BYSETPOS`, `WKST`, `COUNT`, `UNTIL`, `EXDATE`, `RDATE`. `BYHOUR`, `BYMINUTE`, `BYWEEKNO`, `BYYEARDAY`, `HOURLY`/`MINUTELY`/`SECONDLY` se při importu ignorují, s upozorněním. Složitější pravidla zůstávají upravitelná jako text (surový `RRULE`).
- Události v neexistujícím čase (přechod na letní čas) se posouvají o posun platný před přechodem; v nejednoznačném čase (přechod na zimní čas) se bere první výskyt. „Plovoucí“ události (bez časového pásma) zůstávají ve stejném místním čase.
- `DTSTART` je vždy první výskyt, jako v RFC 5545, i když neodpovídá pravidlu.
- Časová pásma ve `VTIMEZONE`, která nejsou názvy IANA, se přiřazují podle pravidel k pásmu IANA, jinak se stanou pevným posunem. Export generuje `VTIMEZONE` z přechodů prohlížeče (platné pro rozsah událostí).
- Import z CLEPSIDRA: přijímá rozvrh (klíč `clepsidra.schedule`: `{"weekday":[{"start":"HH:MM","end":"HH:MM","cat":"somn"}],"weekend":[…]}`) a odpočty (`clepsidra.events`: `[{"name":"…","ts":ms}]`). Přímé čtení z prohlížeče funguje, pouze pokud CLEPSIDRA běžela na stejném původu (origin); jinak se JSON vloží do dialogu. CLEPSIDRA se nemění.
- Naměřený výkon: soubor `.ics` o velikosti 1,2 MB s 5000 událostmi se importuje za několik sekund a vykreslení trvá méně než 150 ms; nad několik desítek tisíc událostí se limitem stává `localStorage` (≈5 MB).

## Soukromí

Běží lokálně a nic neodesílá. Data (události, kalendáře, nastavení) zůstávají v `localStorage`, ve vašem prohlížeči, s předponou `fff.orar.`. Nejsou zde žádné analytické nástroje, cookies ani síťové požadavky (CSP `connect-src 'none'`). Upozornění prohlížeče se vyžadují, pouze pokud výslovně stisknete tlačítko v Nastavení.

## Formáty

- **Import `.ics`** (RFC 5545): `VEVENT`, `VTIMEZONE` (základní), `RRULE`, `EXDATE`, `RDATE`, `RECURRENCE-ID`, `VALARM`, `LOCATION`, `CATEGORIES`, `DURATION`, `DTSTART;VALUE=DATE`, `TZID` (názvy IANA, názvy Windows, předpona `/mozilla.org/…`, `X-LIC-LOCATION`), zalomené řádky, escape sekvence, UTF-8 (s BOM) nebo windows-1252, ukončení řádků CRLF nebo LF. Ověřeno se soubory ve stylu Google Calendar, Outlook a Thunderbird.
- **Export `.ics`:** stabilní `UID`, `DTSTAMP`, zalamování na 75 bajtech bez přerušení znaků UTF-8, `VTIMEZONE`, `VALARM`, upravené výskyty jako `RECURRENCE-ID`. Soubor je při po sobě jdoucích exportech identický.
- **Záložní kopie `.fff.json`:** `{"format":"fff-bundle","schema":1,"app":"orar","version":"1.0.0","updated":"2026-10-14","data":{…}}`.

## Technické údaje

- Jediný `index.html`, bez externích knihoven, bez `eval` a bez inline obsluhy událostí. CSP: `default-src 'none'; script-src 'sha256-…'` (hash skriptu), `style-src 'unsafe-inline'` (dynamické styly barev událostí), `img-src`/`media-src data: blob:` a `worker-src blob:` (pouze pro stahování lokálně vytvořených souborů), `connect-src 'none'`.
- Modul opakování pracuje v nástěnném čase časového pásma události a převádí do zobrazovaného časového pásma pomocí `Intl.DateTimeFormat` (včetně DST). Pravoslavné Velikonoce: Meeusův algoritmus (juliánský kalendář) převedený na gregoriánský.
- Testy: `node tests/test.mjs` (Playwright, Chromium, síť zablokována). Pokrývají Velikonoce a svátky 2024–2035, 420 pravidel RRULE porovnaných s `python-dateutil` (předem vypočtené orákulum v `tests/oracle_rrule.json`), opakování ve 31denních měsících, přestupný rok a DST, round-trip `.ics` s realistickými soubory, nezávislé ověření exportu (parser napsaný zvlášť v testu, plus `tests/ics_check.py` s `icalendar` a `dateutil`, volitelně), 5000 událostí, rozhraní v 8 jazycích, axe-core, horizontální přetečení, tisk, motivy.

## Třetí strany

Neobsahuje kód třetích stran. Testy používají Playwright, axe-core (vkládá se pouze v testech) a volitelně `icalendar` a `python-dateutil` (BSD) pro nezávislé kontroly.

## Překlady

Rumunština je referenční jazyk. Angličtina je psána společně s rumunštinou, ale nebyla ověřena rodilým mluvčím; **francouzština, italština, španělština, portugalština, maďarština a němčina jsou strojové překlady, které rodilí mluvčí neověřili.** Opravy jsou vítány.

## Licence

Licence: MIT — viz soubor `LICENSE` v kořenovém adresáři repozitáře.

## Historie

- 2.1.0 — 2026-10-27: systémová upozornění jdou přes Service Worker, když řídí stránku (vyžadováno na Androidu), s náhradním řešením `new Notification`; omezení alarmů se zavřenou aplikací je zdokumentováno, s alternativou `.ics`/VALARM; Stav/Offline.
- 2.0.0 — 2026-10-26: „Najít časový úsek“ (časová pásma, svátky, zaneprázdněný kalendář) a pozvánky `.ics`.
- 1.0.0 — 2026-10-14: první verze.
