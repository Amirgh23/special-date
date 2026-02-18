# راهنمای تست تم‌ها

## 🚀 راه‌اندازی

### 1. نصب وابستگی‌ها
```bash
cd special-date
npm install
```

### 2. Build کتابخانه
```bash
npm run build:lib
```

### 3. اجرای Demo
```bash
npm run start
```

### 4. باز کردن در مرورگر
```
http://localhost:4200
```

## 🎨 تست تم‌ها

### مراحل تست:

1. روی آیکون 📅 کلیک کنید تا تقویم باز شود
2. روی آیکون 🎨 کلیک کنید تا Theme Selector باز شود
3. هر تم را انتخاب کنید و تغییرات را مشاهده کنید

### چه چیزهایی باید تغییر کند:

✅ **شکل Input:**
- Border radius
- Border style
- Font
- Shadow

✅ **دکمه‌ها:**
- شکل و اندازه
- Border style
- Hover effects
- Active states

✅ **تقویم:**
- شکل container
- شکل روزها
- Font
- Animations

✅ **افکت‌های ویژه:**
- Scanlines (Terminal)
- Glow effects (Neon)
- Hologram (Sci-Fi)
- Blur (Glassmorphism)

## 📋 چک‌لیست تست

برای هر تم:

- [ ] Input field شکل درست دارد
- [ ] دکمه تقویم شکل درست دارد
- [ ] دکمه‌های ناوبری شکل درست دارند
- [ ] دکمه امروز شکل درست دارد
- [ ] روزهای تقویم شکل درست دارند
- [ ] Hover effects کار می‌کنند
- [ ] Font تغییر کرده است
- [ ] افکت‌های ویژه نمایش داده می‌شوند

## 🔍 تم‌های خاص برای تست

### Win95
- بوردرهای 3D
- گوشه‌های مربع
- افکت فشرده شدن

### Terminal
- Scanlines
- Glow سبز
- براکت‌ها

### Neon
- Multi-layer glow
- رنگ‌های vibrant

### Sci-Fi
- Hologram animation
- Clipped corners

### Glassmorphism
- Backdrop blur
- شفافیت

## 🐛 عیب‌یابی

اگر تم‌ها تغییر نمی‌کنند:

1. Cache مرورگر را پاک کنید
2. Library را دوباره build کنید
3. Dev server را restart کنید
4. Console را برای خطاها بررسی کنید

## ✅ نتیجه

اگر همه موارد بالا کار می‌کنند، سیستم تم‌ها به درستی پیاده‌سازی شده است!
