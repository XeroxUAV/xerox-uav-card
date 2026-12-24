# بازسازی وب‌سایت Xerox UAV

بازسازی کامل، ماژولار و pixel-faithful صفحه‌ی <https://xerox.carrd.co/> با **React 19 + Vite 7 + TypeScript**.
هدف، ساخت سایتی با ظاهر مشابه نبود؛ هدف تولید نسخه‌ای است که در کنار نسخه‌ی اصلی، تفاوت بصری قابل تشخیصی نداشته باشد.

نتیجه‌ی مقایسه‌ی تصویری نهایی (اسکرین‌شات کامل صفحه، Chromium در همان ابعاد مرجع؛ هر دو صفحه پس از لود کامل تصاویر `deferred` و استقرار انیمیشن‌ها گرفته شده‌اند):

| اندازه‌ی ویوپورت | ارتفاع صفحه‌ی اصلی | ارتفاع نسخه‌ی بازسازی‌شده | پیکسل‌های متفاوت (Δ>8) | درصد |
|---|---|---|---|---|
| Desktop 1440×900 | 6255 px | 6255 px | 110 / 9,007,200 | 0.0012% |
| Desktop 1366×768 | 6255 px | 6255 px | 180 / 8,544,330 | 0.0021% |
| Mobile 390×844 | 7125 px | 7125 px | 104 / 2,778,750 | 0.0037% |
| Mobile 430×932 | 7020 px | 7020 px | 74 / 3,018,600 | 0.0025% |
| Desktop 800×900 (بریک‌پوینت میانی) | 5488 px | 5488 px | 233 / 4,390,400 | 0.0053% |

در تمام پنج اندازه، **ارتفاع کل صفحه دقیقاً برابر** است و هیچ درخواست ۴۰۴ یا تصویر خرابی وجود ندارد. تمام پیکسل‌های متفاوت (کمتر از ۰.۰۰۶٪)، فقط نقاط ریز «ستاره»های پس‌زمینه هستند؛ پس‌زمینه‌ی سایت یک SVG است که با `<animate>` (SMIL) در بازه‌ی ۵ ثانیه‌ای حرکت می‌کند و چون در لحظه‌ی اسکرین‌شات فاز انیمیشن دو صفحه کاملاً هم‌فاز نیست، این نقاط (روشنایی حداکثر ۴۰ از ۲۵۵) جابه‌جا دیده می‌شوند. خودِ فایل SVG در نسخه‌ی بازسازی‌شده بایت‌به‌بایت همان فایل اصلی است.

علاوه بر این، موقعیت/ابعاد/فونت/رنگ ۳۳ عنصر دارای `id` در چهار ویوپورت مرجع اندازه‌گیری و مقایسه شد: **اختلاف صفر**.

---

## ۱) اجرا

```bash
npm install        # نصب وابستگی‌ها
npm run dev        # سرور توسعه (http://localhost:5173)
npm run build      # خروجی پروداکشن در dist/
npm run preview    # نمایش خروجی build
```

نیازمندی: Node.js 20 یا بالاتر.

> خروجی build به‌کمک `vite-plugin-singlefile` یک `index.html` واحد (JS و CSS درون‌خطی) است؛ تصاویر در `dist/assets/` و فونت‌ها در `dist/fonts/` کپی می‌شوند.

### انتشار روی GitHub Pages

پروژه از قبل برای GitHub Pages آماده است: `base` در `vite.config.ts` برابر `"./"` است (مسیرهای نسبی)، فایل `public/.nojekyll` اضافه شده و workflow خودکار در `.github/workflows/deploy.yml` قرار دارد. همین خروجی هم در ریشه‌ی دامنه و هم زیرمسیر (`/<repo>/`) و حتی با بازکردن فایل از `file://` درست نمایش داده می‌شود.

**روش پیشنهادی — استقرار خودکار با GitHub Actions:**

1. فایل‌های پروژه را در یک مخزن جدید گیت‌هاب کامیت کنید (شاخه‌ی `main` یا `master`):

   ```bash
   git init
   git add .
   git commit -m "Xerox UAV site"
   git remote add origin https://github.com/<نام-کاربری>/<نام-مخزن>.git
   git push -u origin main
   ```

2. در صفحه‌ی مخزن: **Settings → Pages → Build and deployment → Source** را روی **GitHub Actions** بگذارید.
3. به‌محض push، اکشن `Deploy to GitHub Pages` اجرا می‌شود (`npm ci` + npm run build + آپلود `dist/`) و چند دقیقه بعد سایت در زیر منتشر می‌شود:

   `https://<نام-کاربری>.github.io/<نام-مخزن>/`

**روش جایگزین — دستی (بدون Actions):**

```bash
npm ci && npm run build
# سپس محتوای dist/ را در شاخه‌ی gh-pages کامیت و پوش کنید
```

و در **Settings → Pages**، Source را روی شاخه‌ی `gh-pages` و پوشه‌ی `/ (root)` بگذارید. فایل `.nojekyll` داخل `dist/` باعث می‌شود GitHub پردازش Jekyll را انجام ندهد.

> نکته: نیازی به تغییر `base` برای نام مخزن نیست؛ مسیرها نسبی‌اند و برای هر نام مخزنی کار می‌کنند.

---

## ۲) ساختار پروژه

```
.
├── .github/
│   └── workflows/
│       └── deploy.yml          # استقرار خودکار روی GitHub Pages (Actions)
├── public/
│   ├── .nojekyll               # جلوگیری از پردازش Jekyll در GitHub Pages
│   ├── assets/                 # ۸ تصویر اصلی سایت (دانلودشده از منبع، بدون تغییر و بدون فشرده‌سازی)
│   │   ├── image01.jpg         # 1280×853  – افتخارآفرینی در RoboCup
│   │   ├── image02.png         # 1200×240  – لوگوی دانشکده مهندسی برق (PNG شفاف)
│   │   ├── image03.png         # 585×585   – لوگوی Xerox UAV (PNG شفاف)
│   │   ├── image04.jpg         # 1277×853  – اعضای تیم
│   │   ├── image05.jpg         # 630×605   – طراحی برد PCB
│   │   ├── image06.jpg         # 659×586   – نمای نزدیک کوادکوپتر
│   │   ├── image07.jpg         # 630×472   – قطعات و طراحی مکانیکی
│   │   └── image11.jpg         # 1280×853  – نمایش کوادکوپتر در رویداد
│   └── fonts/                  # ۱۴ فایل woff2 فونت Inter (۴۰۰/۵۰۰ + ایتالیک) – همان فایل‌های Google Fonts
├── screenshots/                # اسکرین‌شات‌های نهایی (rebuild-*) و مرجع (reference-*)
├── src/
│   ├── components/
│   │   ├── ButtonList.tsx      # <ul class="buttons-component"> + دکمه‌های فلش‌دار
│   │   ├── IconList.tsx        # <ul class="icons-component"> آیکون‌های LinkedIn/GitHub/Email
│   │   ├── ImageComponent.tsx  # image-component + بازسازی لودر تصاویر lazy (deferred)
│   │   ├── SvgSprite.tsx       # اسپرایت SVG درون‌خطی (فلش، LinkedIn، GitHub، ایمیل)
│   │   └── TextComponent.tsx   # text-component ها (h1/h2/p) با HTML دقیقاً یکسان
│   ├── sections/               # ۸ بخش صفحه، متناظر با container های اصلی
│   │   ├── Hero.tsx            # container06 – لوگو، «Xerox UAV»، شعار، دکمه فرم همکاری
│   │   ├── History.tsx         # container02 – تولد تیم + لوگو (اسکرول‌پوینت #more)
│   │   ├── VoltEdge.tsx        # container04 – رویداد VoltEdge (با data-reorder موبایل)
│   │   ├── TeamOverview.tsx    # text11 + image04 – معرفی تیم و عکس اعضا
│   │   ├── TechPillars.tsx     # container01 – سه ستون الکترونیک/کنترل/مکانیک
│   │   ├── Honors.tsx          # container03 – افتخارات تیم
│   │   ├── Support.tsx         # container05 – جذب اسپانسر + دکمه Get started
│   │   └── Footer.tsx          # icons01 + کپی‌رایت + Made with Carrd
│   ├── hooks/
│   │   ├── useOnVisible.ts     # انیمیشن‌های ورود (fade-up / zoom-in) مطابق carrd
│   │   ├── useMediaQuery.ts    # تشخیص بریک‌پوینت برای data-reorder
│   │   ├── useMobileViewport.ts# ست‌کردن --viewport-height/--background-height در موبایل
│   │   └── useScrollPoints.ts  # اسکرول‌پوینت‌ها (#more) و hashchange
│   ├── lib/
│   │   ├── links.ts            # همه‌ی لینک‌ها و مسیر تصاویر
│   │   └── scrollEvents.ts     # پورت موتور scrollEvents کارد (حالت mode 4، آستانه 0.25)
│   ├── styles/
│   │   ├── inter.css           # @font-face های Inter (local)
│   │   ├── reset.css           # ریست + keyframes اسپینر
│   │   ├── base.css            # پس‌زمینه‌ی گرادیانی + میدان ستاره‌ی متحرک، :root، تگ‌های پایه
│   │   ├── layout.css          # .site-wrapper / .site-main / .inner
│   │   ├── components.css      # image / text / buttons / container / icons / credits
│   │   ├── responsive.css      # بریک‌پوینت‌های ۱۹۲۰ / ۱۶۸۰ / ۱۲۸۰ / ۱۰۲۴ / ۹۸۰ / ۷۳۶ / ۴۸۰ / ۳۶۰
│   │   ├── overrides.css       # استایل دوم صفحه‌ی اصلی (غیرفعال‌کردن اورلی لودینگ)
│   │   └── app.css             # #root { display: contents } و مخفی‌کردن اسپرایت
│   ├── App.tsx                 # چیدمان کامل صفحه
│   ├── content.ts              # همه‌ی متن‌ها/placeholder ها/اسپرایت (استخراج‌شده از منبع)
│   ├── index.css               # نقطه‌ی ورود CSS (ترتیب کسکید دقیقاً مثل سایت اصلی)
│   └── main.tsx
├── index.html
├── package.json
└── README.md
```

---

## ۳) روش کار (Reverse Engineering)

1. **استخراج کامل منبع**: HTML سایت (۱۹۷KB) و هر دو بلاک `<style>` (۱۴۵KB + ۲۳۴B) و اسکریپت درون‌خطی صفحه دانلود و تحلیل شد.
2. **اجرای سایت اصلی در مرورگر واقعی** (Chromium/Playwright) در چهار اندازه‌ی ۱۴۴۰×۹۰۰، ۱۳۶۶×۷۶۸، ۳۹۰×۸۴۴، ۴۳۰×۹۳۲ → اسکرین‌شات تمام‌صفحه + اندازه‌گیری bounding box، فونت، line-height، رنگ و direction همه‌ی عناصر دارای `id`.
3. **دانلود مستقیم ۸ تصویر اصلی** از `https://xerox.carrd.co/assets/images/*?v=3a94bcd2` (بدون تغییر فرمت، بدون تغییر کیفیت، حفظ شفافیت PNG).
4. **دانلود فونت Inter** از همان CSS گوگل‌فونتس که سایت اصلی صدا می‌زند (وزن‌های ۴۰۰ و ۵۰۰ + ایتالیک، با همان `unicode-range`).
5. **بازسازی DOM** با همان `id`ها، کلاس‌ها، `data-*`ها و ترتیب عناصر؛ سپس استفاده از همان CSS اصلی (تقسیم‌شده به فایل‌های منطقی با حفظ ترتیب کسکید).
6. **پورت رفتارهای JS**: انیمیشن‌های ورود (`fade-up` روی تیترها، `zoom-in` روی دو container)، لودر تصاویر `.deferred` با اسپینر و fade، جابه‌جایی ستون‌ها (`data-reorder="1,0"`) زیر ۷۳۶px، اسکرول‌پوینت `#more`، و تنظیم `--viewport-height` در موبایل.
7. **مقایسه‌ی تصویری و اصلاح** تا رسیدن به اختلاف صفر در چیدمان.

---

## ۴) محتوا

- **همه‌ی متن‌ها** عیناً از منبع استخراج شده‌اند (فایل `src/content.ts`)؛ حتی غلط‌های املایی متن اصلی («بنده ی ربات»، «درگسترش»، «استاندارهای») بدون تغییر باقی مانده‌اند.
- تیتر بخش دوم (`text03`) در خودِ سایت اصلی با گلیف‌های Arabic Presentation Forms نوشته شده («ﺗﻮﻟﺪ ﯾﮏ ﺗﯿﻢ …»)؛ نسخه‌ی بازسازی‌شده هم همان کاراکترها را دارد تا شکل رندر یکسان باشد.
- شکست خط‌ها (`<br />`) و `<span class="p">`ها عیناً حفظ شده‌اند.
- **درباره‌ی RTL**: صفحه‌ی اصلی با `lang="en"` و `direction: ltr` رندر می‌شود و همین موضوع باعث می‌شود ستون تصویر در کارت‌ها سمت چپ و متن سمت راست قرار بگیرد و متن‌های فارسیِ وسط‌چین با bidi طبیعی خودشان نمایش داده شوند. چون قانون اصلی «وفاداری مطلق به نسخه‌ی اصلی» است، نسخه‌ی بازسازی‌شده هم دقیقاً با همان `direction: ltr` و `lang="en"` ساخته شده است؛ اگر `dir="rtl"` اعمال شود چیدمان ستون‌ها آینه‌ای و با مرجع متفاوت می‌شود. متن‌های انگلیسی (Inter) نیز LTR و بدون مشکل نمایش داده می‌شوند.

## ۵) لینک‌ها

| عنصر | مقصد |
|---|---|
| دکمه «فرم همکاری \| Collaboration Form» | `https://docs.google.com/forms/d/e/1FAIpQLSdyrCyHC1es5C9C0Uwdr7fPwC-E5YlD8StOBGEZhG6ERmMFMw/viewform?usp=publish-editor` |
| دکمه «Get started» | `#` (در منبع اصلی هم `#` است) |
| آیکون LinkedIn | `https://www.linkedin.com/company/xeroxuav/` |
| آیکون GitHub | `https://github.com/XeroxUAV` |
| آیکون Email | `mailto:user@domain.ext` |
| «Made with Carrd» | `https://carrd.com/build?ref=auto` |

**درباره‌ی ایمیل:** در سایت اصلی، آدرس ایمیل پشت محافظت ایمیل Cloudflare قرار دارد:
`/cdn-cgi/l/email-protection#e396908691a3878c8e828a8dcd869b97`.
این رشته با الگوریتم استاندارد Cloudflare (XOR با بایت اول کلید `0xe3`) دیکود شد و نتیجه **`user@domain.ext`** است. بررسی خود صفحه‌ی زنده در مرورگر واقعی هم نشان می‌دهد اسکریپت `email-decode.min.js` همین مقدار را به‌عنوان `mailto:` قرار می‌دهد، پس مقصد اصلی سایت دقیقاً همین است و چیزی حدس زده نشده است.

## ۶) اختلاف‌های باقی‌مانده

1. **فاز انیمیشن ستاره‌های پس‌زمینه**: پس‌زمینه یک SVG متحرک (SMIL، لوپ ۵ ثانیه‌ای) است؛ در هر لحظه ممکن است ستاره‌ها چند پیکسل جابه‌جا باشند. منبع SVG یکسان است، پس رفتار مستقل از زمان دقیقاً همان است.
2. **جایگزینی تصاویر `assets/images/...` با مسیر نسبی `assets/...`**: مسیر فایل‌ها محلی است (خواسته‌ی پروژه) و برای استقرار در زیرمسیرهایی مثل GitHub Pages نسبی شده؛ پارامتر `?v=3a94bcd2` حذف شده و محتوای فایل‌ها یکی است.
3. **اسکریپت‌های Cloudflare** (email-decode / beacon) در نسخه‌ی بازسازی‌شده وجود ندارند، چون کارکردشان (دیکود ایمیل) به‌صورت مستقیم پیاده شده است.
4. **رفتار کلیک روی دکمه‌ی `href="#"`**: در سایت اصلی این کلیک در عمل باعث بارگذاری مجدد صفحه (و بازگشت به بالا) می‌شود؛ در نسخه‌ی بازسازی‌شده رفتار استاندارد مرورگر (پرش به بالای صفحه) اجرا می‌شود. مقصد لینک تغییر نکرده است.
5. عنوان صفحه (`<title>`) طبق اصل وفاداری همان **Link Hub** صفحه‌ی اصلی است (نه «Xerox UAV»).
6. **فونت فارسی**: سایت اصلی برای متن‌های فارسی از `font-family: 'Inter', sans-serif` استفاده می‌کند و Inter گلیف فارسی ندارد؛ بنابراین متن‌های فارسی با فونت پیش‌فرض `sans-serif` سیستم‌عامل (در ویندوز معمولاً Segoe UI/Tahoma، در مک Geeza Pro، در اندروید Noto Naskh Arabic) رندر می‌شوند. نسخه‌ی بازسازی‌شده دقیقاً همین پشته‌ی فونت را دارد، پس روی هر سیستم، خروجی با نسخه‌ی اصلی همان سیستم یکسان است.

## ۷) اسکرین‌شات‌ها

در پوشه‌ی `screenshots/`:

- `rebuild-desktop-1440.png` / `rebuild-desktop-1366.png` / `rebuild-desktop-800.png`
- `rebuild-mobile-390.png` / `rebuild-mobile-430.png`
- متناظرهای مرجع: `reference-desktop-1440.png`, `reference-desktop-1366.png`, `reference-desktop-800.png`, `reference-mobile-390.png`, `reference-mobile-430.png`
#   x e r o x - u a v - c a r d  
 