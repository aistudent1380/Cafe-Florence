<div align="center" dir="rtl">

# ☕ کافه فلورانس — Cafe Florence

**وب‌سایت و منوی دیجیتال تعاملی کافه فلورانس با طراحی بوتانیکال، تایپوگرافی فارسی و تجربه کاملاً راست‌به‌چپ (RTL)**

<p>
  <img src="https://img.shields.io/badge/React-19-225C49?style=for-the-badge&logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-Ready-184436?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-33837A?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" />
  <img src="https://img.shields.io/badge/Vite-8-B87E45?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Framer_Motion-Animations-225C49?style=for-the-badge&logo=framer&logoColor=white" alt="Framer Motion" />
</p>

</div>

---

<div dir="rtl">

## ✨ معرفی پروژه

**کافه فلورانس (FLORENCE Coffee House)** یک وب‌اپلیکیشن مدرن و واکنش‌گرا برای نمایش منوی تخصصی کافه، سفارش‌گیری آنلاین و رزرو میز است. این پروژه با پالت رنگی الهام‌گرفته از فضای سبز و چوب بلوط (سبز زمردی، کرم شیری و جزئیات گرم) طراحی شده و تمامی تصاویر و فونت‌های فارسی به‌صورت **محلی** درون پروژه قرار دارند تا حتی روی اینترنت ایران با سرعت بالا و بدون وابستگی به سرویس‌های خارجی بارگذاری شوند.

## 🚀 امکانات اصلی

- **اسلایدر معرفی تمام‌صفحه (Hero):** پشتیبانی از کشیدن با موس در دسکتاپ و لمس/سوایپ در موبایل و تبلت با بنرهای اختصاصی و هماهنگ.
- **منوی هوشمند با فیلتر و دسته‌بندی:** ۲۴ آیتم در دسته‌های قهوه‌های گرم، قهوه‌های سرد، نوشیدنی‌های غیرقهوه‌ای و چیزکیک‌های دست‌ساز، همراه با جستجو و مرتب‌سازی.
- **پنجره جزئیات و سفارشی‌سازی محصول:** نمایش تمیز با نسبت تصویر استاندارد ۴:۳، انتخاب سایز لیوان، نوع شیر (برای نوشیدنی‌های لبنی)، میزان شیرینی، شات اضافه اسپرسو و نمایش حس‌وحال مناسب هر آیتم.
- **سیستم ثبت سفارش:** پنل کشویی مدیریت سفارش‌ها، تغییر تعداد، محاسبه خودکار قیمت با اعداد فارسی و پشتیبانی از بسته‌های ترکیبی ویژه.
- **ترکیب‌های پیشنهادی (Curated Pairings):** پکیج‌های هم‌نشینی نوشیدنی و چیزکیک با قیمت ویژه و نمایش میزان صرفه‌جویی.
- **رزرو میز آنلاین:** انتخاب فضای دلخواه (کنار پنجره، فضای آرام داخلی و فضای باز)، تاریخ، ساعت و تعداد مهمانان.
- **درباره فلورانس، نظرات مهمانان، گالری و موقعیت‌یابی:** دارای لینک مسیریابی مستقیم در **نشان**، **بلد** و **گوگل‌مپ**.
- **پروفایل شخصی و ذخیره محلی:** نگهداری تنظیمات و سفارش‌ها با رابط کاربری ساده و روان.
- **منوی همبرگری کامل (فهرست):** دسترسی سریع و قابل‌اسکرول به تمامی بخش‌های سایت، ثبت سفارش و پروفایل در موبایل و تبلت.
- **دارایی‌های کاملاً محلی:** تمامی تصاویر در `src/assets/images/` و فونت‌های `Yekan Bakh FaNum` و `Doran Variable` در `public/fonts/` قرار دارند.

## 🛠 فناوری‌های استفاده‌شده

| بخش | فناوری |
| --- | --- |
| هسته و رابط کاربری | React 19 + TypeScript |
| ابزار ساخت و اجرا | Vite 8 |
| استایل‌دهی | Tailwind CSS v4 |
| انیمیشن‌ها | Framer Motion |
| آیکون‌ها | Lucide React |
| فونت‌های فارسی محلی | Yekan Bakh FaNum + Doran Variable (WOFF2) |

## 📁 ساختار پوشه‌ها

```text
Cafe-Florence/
├── public/
│   └── fonts/                  # فونت‌های محلی WOFF2 (YekanBakh و Doran Variable)
├── src/
│   ├── assets/images/          # تصاویر محلی لوگو، اسلایدر، محصولات، ترکیب‌ها و گالری
│   ├── components/             # کامپوننت‌های رابط کاربری (Navbar، Hero، ProductModal، OrderDrawer و ...)
│   ├── data/                   # داده‌های منو، دسته‌بندی‌ها، ترکیب‌ها، سفارشی‌سازی‌ها و تصاویر
│   ├── hooks/                  # هوک‌های سفارشی
│   ├── pages/                  # صفحه اصلی (Home)
│   ├── styles/fonts.css        # تعریف @font-face فونت‌های محلی
│   ├── utils/                  # ابزارهای قالب‌بندی اعداد و قیمت‌های فارسی
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
└── vite.config.ts
```

## 💻 اجرای پروژه به‌صورت محلی

پیش‌نیاز: نصب بودن **Node.js** روی سیستم.

```bash
# کلون کردن مخزن
git clone https://github.com/aistudent1380/Cafe-Florence.git
cd Cafe-Florence

# نصب وابستگی‌ها
npm install

# اجرای سرور توسعه روی پورت 3000
npm run dev

# ساخت نسخه نهایی (Production Build)
npm run build

# بررسی خطاهای TypeScript
npm run lint
```

## ☁️ انتشار روی Cloudflare Pages

1. مخزن گیت‌هاب خود را در پنل **Cloudflare Pages** متصل کنید.
2. تنظیمات بیلد را به شکل زیر وارد کنید:
   - **Framework preset:** `Vite`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
3. برای دسترسی پایدارتر در ایران، می‌توانید دامنه اختصاصی خود را به پروژه متصل کنید.

## ✏️ شخصی‌سازی سریع اطلاعات کافه

- **قیمت‌ها و آیتم‌های منو:** در فایل `src/data/menuItems.ts`
- **ترکیب‌های پیشنهادی:** در فایل `src/data/combos.ts`
- **گزینه‌های سفارشی‌سازی (سایز، شیر، شیرینی):** در فایل `src/data/customizations.ts`
- **نشانی، ساعت کاری، شماره تماس و اینستاگرام:** در شیء `CAFE_INFO` داخل `src/components/Footer.tsx`

## 🔤 فونت‌های محلی

فایل‌های فونت داخل مسیر `public/fonts/` قرار دارند و به‌صورت خودکار از طریق `src/styles/fonts.css` فراخوانی می‌شوند:

- `YekanBakh-Regular.woff2`
- `YekanBakh-Bold.woff2`
- `Doran-Variable.woff2`

---

<p align="center">
  ساخته‌شده با عشق به قهوه و طراحی مینیمال — <strong>کافه فلورانس (CAFE FLORENCE)</strong>
</p>

</div>
