# تست تم‌ها (Theme Testing)

## مشکل قبلی و راه‌حل

### مشکل:
استایل‌های inline کامپوننت‌ها (با specificity بالا) استایل‌های تم را override می‌کردند.

### راه‌حل:
1. ✅ استایل‌های inline کامپوننت‌ها را minimal کردیم
2. ✅ فقط layout و positioning را در component styles نگه داشتیم
3. ✅ تمام visual styles (colors, borders, shadows, animations) را به تم‌ها سپردیم

## تغییرات انجام شده:

### 1. `jalali-date-picker.component.ts`:
- استایل‌های visual حذف شدند
- فقط positioning و layout باقی ماند

### 2. `jalali-calendar.component.ts`:
- استایل‌های inline به فایل جداگانه منتقل شدند
- `styleUrls: ['./jalali-calendar-minimal.styles.scss']` اضافه شد
- استایل‌ها minimal شدند

### 3. `app.scss`:
- `@import '../../../jalali-date-picker/src/lib/themes/index.scss';` اضافه شد

## چگونه تست کنیم:

### مرحله 1: بررسی در مرورگر
1. باز کردن: http://localhost:4201
2. F12 برای باز کردن Developer Tools
3. انتخاب المان input یا calendar day
4. بررسی Computed Styles

### مرحله 2: تست تم‌های مختلف
1. کلیک روی 🎨
2. انتخاب "Fluent" - باید ببینید:
   - `backdrop-filter: blur(30px)`
   - `border-radius: 8px`
   - سایه‌های نرم

3. انتخاب "Cyberpunk" - باید ببینید:
   - `clip-path: polygon(...)`
   - `text-shadow` با چند رنگ
   - `animation: glitch`
   - نور نئون

4. انتخاب "Win95" - باید ببینید:
   - `border: 2px inset/outset`
   - `border-radius: 0`
   - رنگ‌های خاکستری

### مرحله 3: بررسی CSS Classes
در Developer Tools، المان‌ها باید این کلاس‌ها را داشته باشند:

```html
<!-- برای تم Fluent -->
<div class="jalali-date-picker date-picker-container fluent-theme">
  <input class="date-input" />
  <div class="calendar-container">
    <button class="nav-btn">‹</button>
    <div class="calendar-day">1</div>
  </div>
</div>
```

### مرحله 4: بررسی CSS Specificity
استایل‌های تم باید از این الگو پیروی کنند:
```css
.fluent-theme .date-input { /* specificity: 0,2,0 */ }
.date-input { /* specificity: 0,1,0 */ }
```

تم باید برنده بشه چون specificity بالاتری داره!

## اگر هنوز کار نمی‌کند:

### چک‌لیست:
- [ ] کتابخانه build شده؟ `npm run build:lib`
- [ ] سرور restart شده؟
- [ ] کش مرورگر پاک شده؟ (Ctrl+Shift+R)
- [ ] فایل `app.scss` import تم‌ها را دارد؟
- [ ] کلاس `fluent-theme` روی div والد اعمال شده؟
- [ ] استایل‌های تم در Network tab لود می‌شوند؟

### دیباگ در مرورگر:
```javascript
// در Console مرورگر:
const picker = document.querySelector('.jalali-date-picker');
console.log(picker.className); // باید شامل 'fluent-theme' باشد

const input = document.querySelector('.date-input');
const styles = window.getComputedStyle(input);
console.log(styles.backdropFilter); // برای Fluent باید 'blur(30px)' باشد
console.log(styles.borderRadius); // برای Fluent باید '8px' باشد
```

## انتظارات از هر تم:

### Fluent:
- `backdrop-filter: blur(30px)`
- `border-radius: 8-12px`
- سایه‌های نرم
- Reveal effect

### Cyberpunk:
- `clip-path: polygon(...)`
- `text-shadow` چند رنگ
- `animation: glitch`
- Grid background

### Neumorphism:
- سایه دوگانه (light + dark)
- `box-shadow` با دو مقدار
- گرادیانت ظریف

### Win95:
- `border: 2px inset/outset`
- `border-radius: 0`
- رنگ‌های #c0c0c0

### Y2K:
- گرادیانت کروم
- `background: linear-gradient(...)`
- افکت‌های سبز Matrix

---

## وضعیت فعلی:
- ✅ کتابخانه build شد
- ✅ سرور در حال اجرا است (port 4201)
- ✅ استایل‌های component minimal شدند
- ✅ تم‌ها import شدند در app.scss
- ⏳ منتظر تست در مرورگر...

**لطفاً مرورگر را باز کنید و نتیجه را بررسی کنید!**

