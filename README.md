---
title: Luanti Light Touch
emoji: ⛏️
colorFrom: green
colorTo: blue
sdk: static
app_file: index.html
pinned: false
custom_headers:
  cross-origin-embedder-policy: require-corp
  cross-origin-opener-policy: same-origin
  cross-origin-resource-policy: same-origin
---

# Luanti سبک لمسی

ورود خودکار و مستقیم به سرور تست Minetest Game؛ بدون اسم، رمز، منو، دانلود مپ، ContentDB یا تنظیم دستی. بارگذاری از لحظه بازشدن صفحه شروع می‌شود و فایل‌های ثابت در کش مرورگر می‌مانند. کنترل لمسی به سبک Minecraft موبایل است: جوی‌استیک چپ، کشیدن برای نگاه، ضربه کوتاه روی چیز برای استفاده/در/گذاشتن، نگه‌داشتن برای کندن، ضربه کوتاه روی موجود برای زدن، پرش و خم‌شدن و Aux1 راست، کیف و چت بالا. هیچ دارایی یا کد Minecraft استفاده نشده است.

این بسته سند اصلی صفحه است و نباید داخل iframe دامنه دیگر گذاشته شود. روی میزبانی که هدر نمی‌دهد، `coi-serviceworker.js` هدرهای COOP/COEP/CORP را برای پاسخ‌های هم‌مبدأ اضافه می‌کند و صفحه یک بار تازه می‌شود.

- `_headers`: Cloudflare Pages و Netlify
- `vercel.json`: Vercel
- `netlify.toml`: Netlify
- YAML بالای همین فایل: Hugging Face static Space
- `minetest.conf`: پریست خوانا؛ همان مقدارها در `index.html` با `overrideConf()` پیش از `main()` اجباری اعمال می‌شوند.

سرورهای تست فعلی عمومی‌اند و شهر و سرور اختصاصی ما نیستند:

- It's a small world — `213.239.201.100:30000` (پیش‌فرض؛ در تست مرورگر موبایل وارد دنیای Minetest Game شد)

اتصال مرورگر از پروکسی‌های عمومی DustLabs می‌گذرد. برای نسخه نهایی گروه باید پروکسی و سرور Luanti خودمان جایگزین شود.

مجوزها و منبع‌ها در `LICENSES.md` آمده است. هیچ دارایی Minecraft یا فایل مالکیت‌دار دیگری در بسته نیست.
