# Orar

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 2.3.3 · **Posledná aktualizácia:** 22. november 2026

**Stav:** stabilná · **Offline:** úplne (alarmy a upozornenia iba pri otvorenej aplikácii)

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Orar je kalendár a týždenný rozvrh, ktorý beží v jedinom súbore HTML, bez servera a bez účtu. Má zobrazenia mesiac / týždeň / deň / agenda, týždne podľa ISO 8601, udalosti s časovými pásmami (predvolene Europe/Bucharest), opakovania v štýle RFC 5545 s vizuálnym editorom, alarmy pri otvorenej karte, vypočítané rumunské štátne sviatky (vrátane pohyblivých, od pravoslávnej Veľkej noci), import a export `.ics`, šablóny rozvrhov (zmeny, prednáška/laboratórium), kalkulačku intervalov a odpočítavanie.

![screenshot](screenshot.en.png)

**Aplikácia online:** https://chiuta.github.io/apps/Orar/

## Ako ju používať

- **Navigácia:** tlačidlá Dnes / ‹ / ›, pole „Prejsť na“ alebo klávesnica: `m` `w` `d` `a` (mesiac, týždeň, deň, agenda), `t` (dnes), `n` (nová udalosť), šípky (deň po dni), `Page Up` / `Page Down` (predchádzajúci alebo nasledujúci mesiac/týždeň/deň), `Home` / `End` (začiatok/koniec týždňa), `Enter` (otvorí deň alebo udalosť), `?` (pomocník), `Esc` (zatvorí dialóg).
- **Nová udalosť:** „+ Udalosť“. Názov, začiatok/koniec alebo celý deň, časové pásmo, miesto, popis, kalendár a kategória (farba textu sa vyberá automaticky, s kontrastom AA), alarmy (posun pred udalosťou) a opakovanie.
- **Opakovanie:** denne / týždenne / mesačne / ročne, interval, dni v týždni, „2. utorok“, „posledný piatok“, „posledný deň v mesiaci“, ukončenie podľa počtu opakovaní alebo dátumu (`COUNT` / `UNTIL`), vylúčené dátumy (`EXDATE`) a pridané dátumy (`RDATE`). Editor zobrazuje nasledujúcich 10 opakovaní. Pri úprave alebo mazaní si vyberiete: iba tento výskyt, tento a nasledujúce, alebo celú sériu.
- **Kalendáre:** viacero kalendárov, každý s farbou, zapínateľné/vypínateľné z bočného panela.
- **Sviatky:** zákonný zoznam pre ľubovoľný rok, s dňami voľna a možnými mostovými dňami (iba informatívne). Možno zapnúť aj pravoslávny kalendár (Kvetná nedeľa, Zelený štvrtok, Nanebovstúpenie atď.) a pridať vlastné dni voľna.
- **Šablóny rozvrhov:** zmeny 2-2-4, tri striedavé zmeny, prednáška/laboratórium v párnych/nepárnych týždňoch; vytvárajú série udalostí až do koncového dátumu.
- **Kalkulačka:** dni medzi dvoma dátumami, pracovné dni (bez rumunských štátnych sviatkov, voliteľne aj bez vlastných dní voľna) a pripočítanie pracovných dní.
- **Import / export:** `.ics` (import s rozpoznaním duplicít: preskočiť / prepísať / aj tak importovať; export pre všetky kalendáre alebo pre jeden), záložná kópia `.fff.json`, import z CLEPSIDRA, tlačidlo „Načítať príklad“ a „Vymazať všetko“.
- **Tlač:** tlačidlo „Tlačiť“ (týždeň, mesiac alebo agenda) používa tlačové CSS bez bočných panelov.
- **Alarmy:** pozri nižšie, v časti o obmedzeniach.

## Alarmy so zatvorenou aplikáciou: overené obmedzenie a alternatíva

Ak chcete alarmy aj vtedy, keď je Orar zatvorený: exportujte kalendár ako .ics (alarmy sa do súboru zapisujú ako VALARM) a importujte ho do kalendára vo svojom telefóne alebo počítači, ktorý ich môže spustiť, kým Orar nebeží. Naplánované upozornenia prehliadača nie sú dostupné (Chrome opustil Notification Triggers API) a push upozornenia vyžadujú server, ktorý Orar nemá.

Systémové upozornenia idú cez Service Worker, keď riadi stránku (vyžaduje sa na Androide), a inak priamo z karty; v oboch prípadoch iba pri otvorenom Orar, aj na pozadí.

Zdroje: [Notification Triggers API — vývoj sa skončil](https://developer.chrome.com/docs/web-platform/notification-triggers) a [Periodic Background Sync — iba nainštalované aplikácie, frekvenciu určuje prehliadač, nie aplikácia](https://developer.chrome.com/docs/capabilities/periodic-background-sync). Orar teda môže upozorňovať iba pri otvorení; existujúci Service Worker slúži iba na offline prevádzku.

## Čo NErobí a obmedzenia

- **Alarmy zvonia iba pri otvorenej karte Orar** (zvuk generovaný pomocou WebAudio a, iba ak to výslovne prijmete, upozornenie prehliadača). **Žiadne alarmy, keď je aplikácia zatvorená, ani keď ju nainštalujete ako PWA**: bez servera upozornení sa lokálny súbor nemôže sám prebudiť. Pri opätovnom spustení sa alarmy zmeškané počas zatvorenia zobrazia v informatívnom paneli, bez zvuku.
- Sviatky a dni voľna sú **vypočítané len informatívne a nie sú oficiálnym zdrojom**. Oficiálny zoznam je ten v legislatíve a v rozhodnutiach vlády (udelené dni voľna, mostové dni). Pred akýmkoľvek rozhodnutím si ich tam overte.
- Nesynchronizuje sa medzi zariadeniami a neodoberá online kalendáre (nevykonáva žiadne sieťové volania). Použite export/import `.ics` alebo `.fff.json`.
- Neodosiela pozvánky: polia `ATTENDEE` / `ORGANIZER` v importovaných súboroch sa ignorujú (ich počet sa nahlási). `VTODO`, `VJOURNAL` a zrušené udalosti sa neimportujú.
- Opakovania: podporované sú `FREQ` DAILY/WEEKLY/MONTHLY/YEARLY, `INTERVAL`, `BYDAY` (s pozíciami, napr. `-1FR`), `BYMONTHDAY`, `BYMONTH`, `BYSETPOS`, `WKST`, `COUNT`, `UNTIL`, `EXDATE`, `RDATE`. `BYHOUR`, `BYMINUTE`, `BYWEEKNO`, `BYYEARDAY`, `HOURLY`/`MINUTELY`/`SECONDLY` sa pri importe ignorujú, s upozornením. Zložitejšie pravidlá zostávajú upraviteľné ako text (surový `RRULE`).
- Udalosti v neexistujúcom čase (prechod na letný čas) sa posúvajú o posun platný pred prechodom; v nejednoznačnom čase (prechod na zimný čas) sa berie prvý výskyt. „Plávajúce“ udalosti (bez časového pásma) zostávajú v rovnakom miestnom čase.
- `DTSTART` je vždy prvý výskyt, ako v RFC 5545, aj keď nezodpovedá pravidlu.
- Časové pásma vo `VTIMEZONE`, ktoré nie sú názvami IANA, sa priraďujú podľa pravidiel k pásmu IANA, inak sa stanú pevným posunom. Export generuje `VTIMEZONE` z prechodov prehliadača (platné pre rozsah udalostí).
- Import z CLEPSIDRA: prijíma rozvrh (kľúč `clepsidra.schedule`: `{"weekday":[{"start":"HH:MM","end":"HH:MM","cat":"somn"}],"weekend":[…]}`) a odpočítavania (`clepsidra.events`: `[{"name":"…","ts":ms}]`). Priame čítanie z prehliadača funguje, iba ak CLEPSIDRA bežala na rovnakom pôvode (origin); inak sa JSON vloží do dialógu. CLEPSIDRA sa nemení.
- Namerané výkony: súbor `.ics` s 1,2 MB a 5000 udalosťami sa importuje za niekoľko sekúnd a vykresľovanie trvá menej ako 150 ms; nad niekoľko desiatok tisíc udalostí sa limitom stáva `localStorage` (≈5 MB).

## Súkromie

Beží lokálne a nič neodosiela. Údaje (udalosti, kalendáre, nastavenia) zostávajú v `localStorage`, vo vašom prehliadači, s predponou `fff.orar.`. Nie sú tu žiadne analytické nástroje, cookies ani sieťové požiadavky (CSP `connect-src 'none'`). Upozornenia prehliadača sa vyžiadajú, iba ak výslovne stlačíte tlačidlo v Nastaveniach.

## Formáty

- **Import `.ics`** (RFC 5545): `VEVENT`, `VTIMEZONE` (základné), `RRULE`, `EXDATE`, `RDATE`, `RECURRENCE-ID`, `VALARM`, `LOCATION`, `CATEGORIES`, `DURATION`, `DTSTART;VALUE=DATE`, `TZID` (názvy IANA, názvy Windows, predpona `/mozilla.org/…`, `X-LIC-LOCATION`), zalomené riadky, escape sekvencie, UTF-8 (s BOM) alebo windows-1252, ukončenia riadkov CRLF alebo LF. Overené so súbormi v štýle Google Calendar, Outlook a Thunderbird.
- **Export `.ics`:** stabilné `UID`, `DTSTAMP`, zalamovanie na 75 bajtoch bez prerušenia znakov UTF-8, `VTIMEZONE`, `VALARM`, upravené výskyty ako `RECURRENCE-ID`. Súbor je pri po sebe idúcich exportoch identický.
- **Záložná kópia `.fff.json`:** `{"format":"fff-bundle","schema":1,"app":"orar","version":"1.0.0","updated":"2026-10-14","data":{…}}`.

## Technické údaje

- Jediný `index.html`, bez externých knižníc, bez `eval` a bez inline obsluhy udalostí. CSP: `default-src 'none'; script-src 'sha256-…'` (hash skriptu), `style-src 'unsafe-inline'` (dynamické štýly farieb udalostí), `img-src`/`media-src data: blob:` a `worker-src blob:` (iba na sťahovanie lokálne vygenerovaných súborov), `connect-src 'none'`.
- Motor opakovaní pracuje v nástennom čase časového pásma udalosti a prevádza do zobrazovaného časového pásma pomocou `Intl.DateTimeFormat` (vrátane DST). Pravoslávna Veľká noc: Meeusov algoritmus (juliánsky kalendár) prevedený na gregoriánsky.
- Testy: `node tests/test.mjs` (Playwright, Chromium, sieť zablokovaná). Pokrývajú Veľkú noc a sviatky 2024–2035, 420 pravidiel RRULE porovnaných s `python-dateutil` (vopred vypočítané orákulum v `tests/oracle_rrule.json`), opakovania v 31-dňových mesiacoch, priestupný rok a DST, round-trip `.ics` s reálnymi súbormi, nezávislé overenie exportu (parser napísaný osobitne v teste, plus `tests/ics_check.py` s `icalendar` a `dateutil`, voliteľne), 5000 udalostí, rozhranie v 8 jazykoch, axe-core, horizontálne pretečenie, tlač, témy.

## Tretie strany

Neobsahuje kód tretích strán. Testy používajú Playwright, axe-core (vkladá sa iba v testoch) a voliteľne `icalendar` a `python-dateutil` (BSD) na nezávislé kontroly.

## Preklady

Rumunčina je referenčný jazyk. Angličtina je písaná spolu s rumunčinou, ale nebola overená rodeným hovorcom; **francúzština, taliančina, španielčina, portugalčina, maďarčina a nemčina sú strojové preklady, ktoré rodení hovorcovia neoverili.** Opravy sú vítané.

## Licencia

Licencia: MIT — pozri súbor `LICENSE` v koreňovom adresári repozitára.

## História

- 2.1.0 — 2026-10-27: systémové upozornenia idú cez Service Worker, keď riadi stránku (vyžaduje sa na Androide), s náhradným riešením `new Notification`; obmedzenie alarmov so zatvorenou aplikáciou je zdokumentované, s alternatívou `.ics`/VALARM; Stav/Offline.
- 2.0.0 — 2026-10-26: „Nájsť časový úsek“ (časové pásma, sviatky, zaneprázdnený kalendár) a pozvánky `.ics`.
- 1.0.0 — 2026-10-14: prvá verzia.
