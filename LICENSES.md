# منبع‌ها و مجوزها

این بسته برای تست مستقیم Luanti در مرورگر آماده شده است.

## پوسته مرورگری

- منبع: `paradust7/luanti-wasm`
- نشانی: https://github.com/paradust7/luanti-wasm
- نسخه عمومی آینه‌شده: `663f7017ad2a` از https://luanti.dustlabs.io/
- مجوز پوسته: MIT
- Copyright (c) 2022 paradust7

تغییرهای این بسته در پوسته:

- `launcher.js` مسیر فایل‌ها را از `window.__LUANTI_ASSETS__` می‌گیرد تا همه فایل‌ها هم‌مبدأ باشند.
- `worker.js` مسیر `luanti.js` و `luanti.wasm` هم‌مبدأ را می‌گیرد.
- `index.html` ورود یک‌ضربه‌ای، کش فایل‌های بازی، برچسب فارسی دکمه‌های لمسی و پریست لمسی و سبک را با `overrideConf()` پیش از `main()` اجباری اعمال می‌کند و مستقیم به سرور تست وصل می‌شود. نوشته راهنمای تنظیمات و پنل تنظیمات پوسته در این تست پنهان شده‌اند تا صفحه بازی بزرگ‌تر و خلوت‌تر باشد.
- موتور WebAssembly و بسته‌های `base.pack` و `certs.pack` دست‌نخورده آینه شده‌اند.

متن مجوز MIT:

```text
MIT License

Copyright (c) 2022 paradust7

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## موتور و بازی

- Luanti: LGPL-2.1-or-later — https://docs.luanti.org/for-creators/licensing/
- کد Minetest Game: LGPL-2.1
- رسانه Minetest Game: معمولاً CC BY-SA 3.0 و نیازمند انتساب
- xterm.js و addon-fit: MIT، با اعلام حق نشر داخل خود فایل‌ها

اگر موتور یا Minetest Game تغییر داده شود، تغییر و کد منبع تغییرکرده باید در دسترس باشد و اعلام‌های حق نشر حذف نشوند. این بسته موتور را تغییر نداده است.

هیچ فایل اصلی Minecraft، Dust2، GTA یا دارایی Mojang/Microsoft، Valve و Rockstar در این بسته نیست.
