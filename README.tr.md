# Orar

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.3.3 · **Son güncelleme:** 2026-11-22

**Durum:** kararlı · **Çevrimdışı:** tam (alarmlar ve bildirimler yalnızca uygulama açıkken)

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Orar, sunucu ve hesap gerektirmeden tek bir HTML dosyasında çalışan bir takvim ve haftalık programdır. Ay / hafta / gün / gündem görünümleri, ISO 8601 haftaları, saat dilimli etkinlikler (varsayılan olarak Europe/Bucharest), görsel düzenleyicili RFC 5545 tarzı yinelemeler, sekme açıkken çalan alarmlar, hesaplanan Romanya resmî tatilleri (Ortodoks Paskalyası'ndan hesaplanan oynak tatiller dahil), `.ics` içe ve dışa aktarma, program şablonları (vardiyalar, ders/laboratuvar), aralık hesaplayıcısı ve geri sayım sunar.

![ekran görüntüsü](screenshot.en.png)

**Canlı uygulama:** https://chiuta.github.io/apps/Orar/

## Nasıl kullanılır

- **Gezinme:** Bugün / ‹ / › düğmeleri, "Git" alanı veya klavye: `m` `w` `d` `a` (ay, hafta, gün, gündem), `t` (bugün), `n` (yeni etkinlik), oklar (gün gün), `Page Up` / `Page Down` (önceki veya sonraki ay/hafta/gün), `Home` / `End` (haftanın başı/sonu), `Enter` (günü veya etkinliği aç), `?` (yardım), `Esc` (iletişim kutusunu kapat).
- **Yeni etkinlik:** "+ Etkinlik". Başlık, başlangıç/bitiş veya tüm gün, saat dilimi, yer, açıklama, takvim ve kategori (metin rengi AA kontrastıyla otomatik seçilir), alarmlar (etkinlikten önceki fark) ve yineleme.
- **Yineleme:** günlük / haftalık / aylık / yıllık, aralık, haftanın günleri, "2. Salı", "son Cuma", "ayın son günü", tekrar sayısına veya tarihe göre bitiş (`COUNT` / `UNTIL`), hariç tutulan tarihler (`EXDATE`) ve eklenen tarihler (`RDATE`). Düzenleyici sonraki 10 yinelemeyi gösterir. Düzenlerken veya silerken seçersiniz: yalnızca bu yineleme, bu ve sonrakiler veya tüm seri.
- **Takvimler:** her biri kendi renginde birden çok takvim; yan panelden açılıp kapatılır.
- **Tatiller:** istenen herhangi bir yıl için yasal liste, tatil günleri ve olası köprü günleriyle (yalnızca bilgi amaçlı). Bir Ortodoks takvimi (Palmiye Pazarı, Kutsal Perşembe, Göğe Yükseliş vb.) de açılabilir ve kendi tatil günleriniz eklenebilir.
- **Program şablonları:** 2-2-4 vardiyaları, üç dönüşümlü vardiya, çift/tek haftalarda ders/laboratuvar; bir bitiş tarihine kadar etkinlik serileri oluştururlar.
- **Hesaplayıcı:** iki tarih arasındaki günler, iş günleri (Romanya resmî tatilleri hariç, isteğe bağlı olarak kendi tatil günleriniz de hariç) ve iş günü ekleme.
- **İçe / dışa aktarma:** `.ics` (yinelenenleri algılayarak içe aktarma: atla / üzerine yaz / yine de içe aktar; tüm takvimler veya tek biri için dışa aktarma), `.fff.json` yedek kopyası, CLEPSIDRA'dan içe aktarma, "Örnek yükle" düğmesi ve "Tümünü sil".
- **Yazdırma:** "Yazdır" düğmesi (hafta, ay veya gündem) yan panelsiz bir yazdırma CSS'i kullanır.
- **Alarmlar:** aşağıda, sınırlar bölümüne bakın.

## Uygulama kapalıyken alarmlar: doğrulanmış sınır ve alternatif

Orar kapalıyken bile çalan alarmlar için: takvimi .ics olarak dışa aktarın (alarmlar dosyaya VALARM olarak yazılır) ve telefonunuzun ya da bilgisayarınızın takvimine aktarın; Orar çalışmıyorken alarmları o takvim çaldırabilir. Zamanlanmış tarayıcı bildirimleri kullanılamaz (Chrome, Notification Triggers API'sinden vazgeçti), anlık bildirimler ise Orar'ın sahip olmadığı bir sunucu gerektirir.

Sistem bildirimleri, Service Worker sayfayı denetlediğinde onun üzerinden (Android'de zorunlu), aksi halde doğrudan sekmeden gider; her iki durumda da yalnızca Orar açıkken, arka planda bile.

Kaynaklar: [Notification Triggers API — development has ended](https://developer.chrome.com/docs/web-platform/notification-triggers) ve [Periodic Background Sync — installed apps only, frequency decided by the browser, not the app](https://developer.chrome.com/docs/capabilities/periodic-background-sync). Dolayısıyla Orar yalnızca açıkken bildirim gönderebilir; mevcut Service Worker yalnızca çevrimdışı çalışmayı sağlar.

## Ne YAPMAZ ve sınırlar

- **Alarmlar yalnızca Orar sekmesi açıkken çalar** (WebAudio ile üretilen bir ses ve, yalnızca açıkça kabul ederseniz, bir tarayıcı bildirimi). **Uygulama kapalıyken alarm yoktur, PWA olarak kursanız bile**: bir bildirim sunucusu olmadan yerel bir dosya kendini uyandıramaz. Yeniden başlatıldığında, kapalıyken kaçırılan alarmlar sessiz, bilgilendirici bir şeritte görünür.
- Tatiller ve izin günleri **bilgi amaçlı hesaplanır ve resmî kaynak değildir**. Resmî liste, mevzuattaki ve Hükûmet kararlarındaki listedir (verilen izin günleri, köprü günleri). Herhangi bir karardan önce bunları oradan kontrol edin.
- Cihazlar arasında eşitleme yapmaz ve çevrimiçi takvimlere abone olmaz (ağ çağrısı yapmaz). `.ics` veya `.fff.json` dışa/içe aktarmayı kullanın.
- Davetiye göndermez: içe aktarılan dosyalardaki `ATTENDEE` / `ORGANIZER` alanları yok sayılır (sayıları bildirilir). `VTODO`, `VJOURNAL` ve iptal edilmiş etkinlikler içe aktarılmaz.
- Yinelemeler: `FREQ` DAILY/WEEKLY/MONTHLY/YEARLY, `INTERVAL`, `BYDAY` (konumlarla, ör. `-1FR`), `BYMONTHDAY`, `BYMONTH`, `BYSETPOS`, `WKST`, `COUNT`, `UNTIL`, `EXDATE`, `RDATE` desteklenir. `BYHOUR`, `BYMINUTE`, `BYWEEKNO`, `BYYEARDAY`, `HOURLY`/`MINUTELY`/`SECONDLY` içe aktarmada bir uyarıyla yok sayılır. Daha karmaşık kurallar metin olarak (ham `RRULE`) düzenlenebilir kalır.
- Var olmayan bir saatteki etkinlikler (yaz saatine geçiş), geçişten önce geçerli olan farkla kaydırılır; belirsiz bir saatte (kış saatine geçiş) ilk oluşum alınır. "Yüzen" etkinlikler (saat dilimsiz) aynı yerel saatte kalır.
- `DTSTART`, kurala uymasa bile, RFC 5545'te olduğu gibi her zaman ilk oluşumdur.
- `VTIMEZONE` içindeki IANA adı olmayan saat dilimleri, kurallar üzerinden bir IANA dilimiyle eşleştirilir, aksi halde sabit bir farka dönüşür. Dışa aktarma, `VTIMEZONE` değerini tarayıcının geçişlerinden üretir (etkinliklerin aralığı için geçerli).
- CLEPSIDRA'dan içe aktarma: programı (anahtar `clepsidra.schedule`: `{"weekday":[{"start":"HH:MM","end":"HH:MM","cat":"somn"}],"weekend":[…]}`) ve geri sayımları (`clepsidra.events`: `[{"name":"…","ts":ms}]`) kabul eder. Tarayıcıdan doğrudan okuma yalnızca CLEPSIDRA aynı origin'de çalıştıysa işe yarar; aksi halde JSON iletişim kutusuna yapıştırılır. CLEPSIDRA değiştirilmez.
- Ölçülen performans: 5000 etkinlikli 1,2 MB'lık bir `.ics` dosyası birkaç saniyede içe aktarılır ve çizimler 150 ms'nin altında sürer; birkaç on bin etkinliğin ötesinde sınır `localStorage` (≈5 MB) olur.

## Gizlilik

Yerel çalışır ve hiçbir şey göndermez. Veriler (etkinlikler, takvimler, ayarlar) tarayıcınızdaki `localStorage` içinde, `fff.orar.` önekiyle kalır. Analitik, çerez veya ağ isteği yoktur (CSP `connect-src 'none'`). Tarayıcı bildirimleri yalnızca Ayarlar'daki düğmeye açıkça basarsanız istenir.

## Biçimler

- **`.ics` içe aktarma** (RFC 5545): `VEVENT`, `VTIMEZONE` (temel), `RRULE`, `EXDATE`, `RDATE`, `RECURRENCE-ID`, `VALARM`, `LOCATION`, `CATEGORIES`, `DURATION`, `DTSTART;VALUE=DATE`, `TZID` (IANA adları, Windows adları, `/mozilla.org/…` öneki, `X-LIC-LOCATION`), katlanmış satırlar, kaçış dizileri, UTF-8 (BOM'lu) veya windows-1252, CRLF veya LF satır sonları. Google Calendar, Outlook ve Thunderbird tarzı dosyalarla doğrulandı.
- **`.ics` dışa aktarma:** kararlı `UID`, `DTSTAMP`, UTF-8 karakterlerini bölmeden 75 baytta katlama, `VTIMEZONE`, `VALARM`, değiştirilmiş oluşumlar `RECURRENCE-ID` olarak. Dosya art arda dışa aktarmalarda aynıdır.
- **`.fff.json` yedek kopyası:** `{"format":"fff-bundle","schema":1,"app":"orar","version":"1.0.0","updated":"2026-10-14","data":{…}}`.

## Teknik

- Tek bir `index.html`; harici kitaplık, `eval` ve satır içi işleyici yok. CSP: `default-src 'none'; script-src 'sha256-…'` (betiğin karması), `style-src 'unsafe-inline'` (etkinlik renklerinin dinamik stilleri), `img-src`/`media-src data: blob:` ve `worker-src blob:` (yalnızca yerel olarak üretilen dosyaları indirmek için), `connect-src 'none'`.
- Yineleme motoru, etkinliğin saat diliminin duvar saatiyle çalışır ve `Intl.DateTimeFormat` ile (DST dahil) görüntüleme saat dilimine dönüştürür. Ortodoks Paskalyası: Meeus algoritması (Jülyen takvimi), Gregoryen'e dönüştürülmüş.
- Testler: `node tests/test.mjs` (Playwright, Chromium, ağ engelli). 2024–2035 Paskalya ve tatillerini, `python-dateutil` ile karşılaştırılan 420 RRULE kuralını (`tests/oracle_rrule.json` içinde önceden hesaplanmış kehanet), 31 günlük aylardaki yinelemeleri, artık yılı ve DST'yi, gerçekçi dosyalarla `.ics` gidiş-dönüşünü, dışa aktarmanın bağımsız doğrulamasını (testte ayrıca yazılmış bir ayrıştırıcı ile isteğe bağlı olarak `icalendar` ve `dateutil` kullanan `tests/ics_check.py`), 5000 etkinliği, 8 dildeki arayüzü, axe-core'u, yatay taşmayı, yazdırmayı ve temaları kapsarlar.

## Üçüncü taraflar

Üçüncü taraf kodu içermez. Testler Playwright'ı, axe-core'u (yalnızca testlerde enjekte edilir) ve bağımsız denetimler için isteğe bağlı olarak `icalendar` ve `python-dateutil` (BSD) kullanır.

## Çeviriler

Romence başvuru dilidir. İngilizce, Romence ile birlikte yazılmıştır ancak anadili konuşanlarca doğrulanmamıştır; **Fransızca, İtalyanca, İspanyolca, Portekizce, Macarca ve Almanca makine çevirisidir, anadili konuşanlarca doğrulanmamıştır.** Düzeltmeler memnuniyetle karşılanır.

## Lisans

Lisans: MIT — deponun kökündeki `LICENSE` dosyasına bakın.

## Geçmiş

- 2.1.0 — 2026-10-27: sistem bildirimleri, Service Worker sayfayı denetlediğinde onun üzerinden (Android'de zorunlu), `new Notification` yedeğiyle gider; uygulama kapalıyken alarm sınırı, `.ics`/VALARM alternatifiyle belgelendi; Durum/Çevrimdışı.
- 2.0.0 — 2026-10-26: "Zaman aralığı bul" (saat dilimleri, tatiller, meşgul takvim) ve `.ics` davetleri.
- 1.0.0 — 2026-10-14: ilk sürüm.
