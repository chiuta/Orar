# Orar

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versiya:** 2.3.3 · **Soñki yañartma:** 2026-11-22

**Vaziyet:** sabit · **Oflayn:** tam (alarmlar ve bildirimler faqat ilova açıq vaqıtta)

Interfeys tilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Orar — server ve hesapsız, bir tek HTML dosyasında çalışqan takvim ve afta cedvelidir. Ay / afta / kün / gündem körünişleri, ISO 8601 aftaları, saat kemerli vaqialar (kelişimli olaraq Europe/Bucharest), körgezmeli redaktorlı RFC 5545 üslübında tekrarlamalar, sekme açıq vaqıtta çalğan alarmlar, esaplanğan Romaniya devlet bayramları (Ortodoks Paskalyasından esaplanğan ögişkenleri de ketirip), `.ics` içeri ve taşqarı aktarma, cedvel şablonları (nöbetler, ders/laboratoriya), aralıq esaplayıcısı ve keri sayım bar.

![ekran körünişi](screenshot.en.png)

**Canlı ilova:** https://chiuta.github.io/apps/Orar/

## Nasıl qullanılır

- **Gezinme:** Bugün / ‹ / › töğmeleri, "Bar" alanı yaki klaviatura: `m` `w` `d` `a` (ay, afta, kün, gündem), `t` (bugün), `n` (yañı vaqia), oqlar (kün-künden), `Page Up` / `Page Down` (evelki yaki soñraki ay/afta/kün), `Home` / `End` (aftanıñ başı/soñu), `Enter` (künni yaki vaqiani aç), `?` (yardım), `Esc` (diyalogni qapat).
- **Yañı vaqia:** "+ Vaqia". Serlevha, başlanğıç/soñ yaki bütün kün, saat kemeri, yer, tarif, takvim ve kategoriya (metin rengi AA kontrastı ile özü saylanır), alarmlar (vaqiadan evelki fark) ve tekrarlama.
- **Tekrarlama:** künlik / aftalıq / aylıq / yıllıq, aralıq, aftanıñ künleri, "2-nci salı", "soñki cuma", "ayın soñki küni", tekrar sanı yaki tarih boyunca soñ (`COUNT` / `UNTIL`), istisna etilgen tarihler (`EXDATE`) ve qoşulğan tarihler (`RDATE`). Redaktor soñraki 10 tekrarlamanı köstere. Tüzetkende yaki sildirgende saylarsıñız: faqat bu tekrarlama, bu ve soñrakiler yaki bütün seriya.
- **Takvimler:** her biri öz rengi ile birneçe takvim; yan panelden açılıp qapatılır.
- **Bayramlar:** istegen yıl içün qanuniy cedvel, istirahat künleri ve mümkün köprü künleri ile (faqat malümat içün). Ortodoks takvimi de (Palma Bazarı, Büyük Persembe, Kökke Köterilme ve ilh.) açılabilir ve öz istirahat künleriñiz qoşula bile.
- **Cedvel şablonları:** 2-2-4 nöbetleri, üç almaşqan nöbet, çift/tek aftalarda ders/laboratoriya; soñ tarihke qadar vaqia serialarını yaratalar.
- **Esaplayıcı:** eki tarih arasındaki künler, iş künleri (Romaniya devlet bayramlarısız, istege köre öz istirahat künleriñizsiz de) ve iş küni qoşuv.
- **İçeri / taşqarı aktarma:** `.ics` (tekrarlarnı tapqan içeri aktarma: atla / üstüne yaz / yine de içeri aktar; barlıq takvimler yaki biri içün taşqarı aktarma), `.fff.json` yedek kopiyası, CLEPSIDRA'dan içeri aktarma, "Örnek yükle" töğmesi ve "Hepsini sil".
- **Basma:** "Bas" töğmesi (afta, ay yaki gündem) yan panellersiz bir basma CSS'ini qullana.
- **Alarmlar:** aşağıda, çeklemeler bölümine baqıñız.

## İlova qapalı vaqıtta alarmlar: tasdiqlanğan çekleme ve alternativa

Orar qapalı bolğanda da çalğan alarmlar içün: takvimni .ics olaraq taşqarı aktarıñız (alarmlar dosyağa VALARM olaraq yazıla) ve telefon yaki kompyuter takvimine içeri aktarıñız; Orar çalışmağanda alarmlarnı o takvim çaldıra bile. Cedvellengen brauzer bildirimleri mevcut degil (Chrome Notification Triggers API'ni taşladı), push-bildirimler ise Orar'da olmağan bir serverni talap eter.

Sistema bildirimleri, Service Worker saifeni nazaret etkende o vasıtasınen (Android'de zarur), aksi halde toğrudan sekmeden kete; eki halde de faqat Orar açıq vaqıtta, fonda da.

Menbalar: [Notification Triggers API — development has ended](https://developer.chrome.com/docs/web-platform/notification-triggers) ve [Periodic Background Sync — installed apps only, frequency decided by the browser, not the app](https://developer.chrome.com/docs/capabilities/periodic-background-sync). Demek, Orar faqat açıq vaqıtta bildirim bere bile; mevcut Service Worker faqat oflayn çalışmanı temin eter.

## Neni ETMEZ ve çeklemeler

- **Alarmlar faqat Orar sekmesi açıq vaqıtta çala** (WebAudio ile yaratılğan bir ses ve, faqat açıqça razı olsañız, brauzer bildirimi). **İlova qapalı vaqıtta alarm yoq, PWA olaraq qursañız da**: bildirim serverisiz yerli dosya özünü uyandıra bilmey. Qaytadan başlatqanda, qapalı vaqıtta qaçırılğan alarmlar sessiz, malümat beren bir şeritte körüne.
- Bayramlar ve istirahat künleri **malümat içün esaplana ve resmiy menba degil**. Resmiy cedvel — qanunçılıqtaki ve Hükümet qararlarındaki cedveldir (berilgen istirahat künleri, köprü künleri). Er bir qarardan evel olarnı orada teşkeriñiz.
- Cihazlar arasında eşleşmey ve onlayn takvimlerge abune olmay (tarmaq çağırışı yapmay). `.ics` yaki `.fff.json` taşqarı/içeri aktarmanı qullanıñız.
- Davetiye yibermey: içeri aktarılğan dosyalardaki `ATTENDEE` / `ORGANIZER` alanları saymaya (sanı haber berile). `VTODO`, `VJOURNAL` ve ret etilgen vaqialar içeri aktarılmay.
- Tekrarlamalar: `FREQ` DAILY/WEEKLY/MONTHLY/YEARLY, `INTERVAL`, `BYDAY` (mevqelerle, meselâ `-1FR`), `BYMONTHDAY`, `BYMONTH`, `BYSETPOS`, `WKST`, `COUNT`, `UNTIL`, `EXDATE`, `RDATE` destekleney. `BYHOUR`, `BYMINUTE`, `BYWEEKNO`, `BYYEARDAY`, `HOURLY`/`MINUTELY`/`SECONDLY` içeri aktarmada bir ihtar ile saylanmay. Daha murekkep qaideler metin olaraq (ham `RRULE`) tüzetilebilir qala.
- Yoq olğan saattaki vaqialar (yaz saatine keçiş), keçişten evel qaide olğan fark ile sürüşe; belgisiz saatte (qış saatine keçiş) ilk peyda olış alına. "Süzgen" vaqialar (saat kemersiz) o ocaq yerli saatte qala.
- `DTSTART` her vaqıt ilk peyda olışdır, RFC 5545'teki kibi, qaidege uymasa da.
- `VTIMEZONE`'daki IANA adı olmağan saat kemerleri qaideler vasıtasınen bir IANA kemeri ile deñeştirile, aksi halde sabit fark ola. Taşqarı aktarma `VTIMEZONE`'ni brauzerniñ keçişlerinden yarata (vaqialar aralığı içün yaramlı).
- CLEPSIDRA'dan içeri aktarma: cedvelni (açar `clepsidra.schedule`: `{"weekday":[{"start":"HH:MM","end":"HH:MM","cat":"somn"}],"weekend":[…]}`) ve keri sayımlarnı (`clepsidra.events`: `[{"name":"…","ts":ms}]`) qabul ete. Brauzerden toğrudan oqumaq faqat CLEPSIDRA o ocaq origin'de çalışqan olsa işley; aksi halde JSON diyalogğa yapıştırıla. CLEPSIDRA deñiştirilmey.
- Ölçülgen unumlılıq: 5000 vaqialı 1,2 MB'lıq `.ics` dosyası birneçe saniyede içeri aktarıla ve çizim 150 ms'den az çeke; birneçe on bin vaqiadan soñ çekleme `localStorage` (≈5 MB) ola.

## Mahremiyet

Yerli çalışa ve hiç bir şey yibermey. Malümatlar (vaqialar, takvimler, ayarlar) brauzeriñizdeki `localStorage`'de, `fff.orar.` öneki ile qala. Analitika, çerezler yaki tarmaq soraları yoq (CSP `connect-src 'none'`). Brauzer bildirimleri faqat Ayarlardaki töğmege açıqça bassañız sorala.

## Formatlar

- **`.ics` içeri aktarma** (RFC 5545): `VEVENT`, `VTIMEZONE` (esas), `RRULE`, `EXDATE`, `RDATE`, `RECURRENCE-ID`, `VALARM`, `LOCATION`, `CATEGORIES`, `DURATION`, `DTSTART;VALUE=DATE`, `TZID` (IANA adları, Windows adları, `/mozilla.org/…` öneki, `X-LIC-LOCATION`), büklengen satırlar, qaçış dizileri, UTF-8 (BOM ile) yaki windows-1252, CRLF yaki LF satır soñları. Google Calendar, Outlook ve Thunderbird üslübındaki dosyalarnen teşkerildi.
- **`.ics` taşqarı aktarma:** sabit `UID`, `DTSTAMP`, UTF-8 işaretlerini bölmeden 75 baytta bükme, `VTIMEZONE`, `VALARM`, deñiştirilgen peyda olışlar `RECURRENCE-ID` olaraq. Dosya ardı-ardına taşqarı aktarmalarda bir kibi.
- **`.fff.json` yedek kopiyası:** `{"format":"fff-bundle","schema":1,"app":"orar","version":"1.0.0","updated":"2026-10-14","data":{…}}`.

## Tehnik

- Bir tek `index.html`; haricî kitaphane, `eval` ve satır içi işleyici yoq. CSP: `default-src 'none'; script-src 'sha256-…'` (skriptniñ haşı), `style-src 'unsafe-inline'` (vaqia renklerinin dinamik stilleri), `img-src`/`media-src data: blob:` ve `worker-src blob:` (faqat yerli yaratılğan dosyalarnı indirmek içün), `connect-src 'none'`.
- Tekrarlama motoru vaqianıñ saat kemeriniñ divar saati ile çalışa ve `Intl.DateTimeFormat` ile (DST ketirip) körsetme saat kemerine çevire. Ortodoks Paskalyası: Meeus algoritması (Yulian takvimi), Grigorian'ğa çevirilgen.
- Testler: `node tests/test.mjs` (Playwright, Chromium, tarmaq bloklanğan). 2024–2035 Paskalya ve bayramlarını, `python-dateutil` ile deñeştirilgen 420 RRULE qaidesini (`tests/oracle_rrule.json`'da evelden esaplanğan kehanet), 31 künlik aylardaki tekrarlamalarnı, kebise yılını ve DST'ni, real dosyalarnen `.ics` barıp-kelmesini, taşqarı aktarmanıñ serbest teşkerüvini (testte ayrıca yazılğan bir ayrıştırıcı ile istege köre `icalendar` ve `dateutil` qullanğan `tests/ics_check.py`), 5000 vaqianı, 8 tildeki interfeysni, axe-core'nı, ufqiy taşmanı, basmanı, temalarnı qapsaylar.

## Üçünci taraflar

Üçünci taraf kodunı ihtiva etmey. Testler Playwright'nı, axe-core'nı (faqat testlerde kirsetile) ve serbest teşkerüvler içün istege köre `icalendar` ve `python-dateutil` (BSD) qullanalar.

## Tercümeler

Rumın tili esas tildir. İngliz tili Rumın tili ile bile yazılğan, amma ana tili ile söyleşkenler tarafından teşkerilmegen; **Fransuz, İtalyan, İspan, Portugal, Macar ve Alman tilleri makine tercümeleridir, ana tili ile söyleşkenler tarafından teşkerilmegen.** Tüzetmeler qabul etilir.

## Lisenziya

Lisenziya: MIT — deponıñ kökündeki `LICENSE` dosyasına baqıñız.

## Tarih

- 2.1.0 — 2026-10-27: sistema bildirimleri, Service Worker saifeni nazaret etkende o vasıtasınen (Android'de zarur), `new Notification` yedeği ile kete; ilova qapalı vaqıtta alarm çeklemesi `.ics`/VALARM alternativası ile hüjjetlengen; Vaziyet/Oflayn.
- 2.0.0 — 2026-10-26: "Vaqıt aralığı tap" (saat kemerleri, bayramlar, meşğul takvim) ve `.ics` davetiyeleri.
- 1.0.0 — 2026-10-14: ilk versiya.
