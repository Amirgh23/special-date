# راهنمای Demo Application

## 🎯 صفحات Demo

### 1. All Themes (`/all-themes`) - پیش‌فرض
نمایش تمام 48 تم به صورت یکجا

**ویژگی‌ها:**
- نمایش 48 کامپوننت مستقل
- دسته‌بندی شده در 7 گروه
- هر تم با gradient و badge مخصوص
- Responsive و زیبا

**URL:** `http://localhost:4200/all-themes`

### 2. Themed Demo (`/themed`)
نمایش 8 تم محبوب با جزئیات بیشتر

**ویژگی‌ها:**
- Material, Fluent, Glassmorphism, Neumorphism
- Cyberpunk, Neon, Win95, Terminal
- نمایش bundle size
- مقایسه performance

**URL:** `http://localhost:4200/themed`

### 3. Classic Demo (`/classic`)
Demo قدیمی با theme selector

**ویژگی‌ها:**
- کامپوننت پایه
- Theme selector
- سازگاری با کد قدیمی

**URL:** `http://localhost:4200/classic`

---

## 🚀 اجرای Demo

### Development
```bash
npm start
```
سپس به `http://localhost:4200` بروید

### Build
```bash
npm run build:demo
```

---

## 📁 ساختار فایل‌ها

```
projects/demo/src/app/
├── all-themes-demo.component.ts      # نمایش تمام 48 تم
├── all-themes-demo.component.html
├── all-themes-demo.component.scss
│
├── themed-demo.component.ts          # نمایش 8 تم محبوب
│
├── app.ts                            # Demo کلاسیک
├── app.html
├── app.scss
│
└── app.routes.ts                     # Routing
```

---

## 🎨 دسته‌بندی تم‌ها در Demo

### System & Material (7)
- Material Design
- Material You
- Fluent Design
- HIG
- Neumorphism
- Glassmorphism
- Claymorphism

### Neon & Cyberpunk (6)
- Neon
- Synthwave
- Cyberpunk
- Vaporwave
- Glitch
- Retrowave

### Retro & Vintage (7)
- Windows 95
- Retro 80s
- Retro 90s
- Vintage
- Art Deco
- Mid-Century
- Retro Futurism

### Minimal & Modern (5)
- Minimal
- Modern
- Corporate
- Swiss
- Brutalism

### Hand-drawn & Organic (4)
- Paper
- Doodle
- Organic
- Earthy

### Special & Popular (4)
- Memphis
- Bauhaus
- Steampunk
- Y2K

### Other (15)
- Terminal
- HUD
- Sci-Fi
- Luxury
- Aurora
- Desert
- Forest
- Ocean
- Dark
- Sunset
- Rose
- Pastel
- Midnight
- Monochrome
- Gradient

---

## 💡 نکات

### Performance
- هر صفحه فقط تم‌های خودش را load می‌کند
- Tree-shaking خودکار
- Lazy loading برای routing

### Responsive
- Mobile-first design
- Breakpoints: 480px, 768px, 1024px
- Touch-friendly

### Accessibility
- Keyboard navigation
- Screen reader support
- Focus indicators

---

## 🔧 سفارشی‌سازی

### اضافه کردن تم جدید به Demo

1. Import کامپوننت:
```typescript
import { NewThemeDatePickerComponent } from 'jalali-date-picker/themed-pickers';
```

2. اضافه به imports:
```typescript
imports: [
  // ...
  NewThemeDatePickerComponent
]
```

3. اضافه به HTML:
```html
<jalali-new-theme-date-picker [(ngModel)]="selectedDate"></jalali-new-theme-date-picker>
```

### تغییر استایل

فایل‌های SCSS را ویرایش کنید:
- `all-themes-demo.component.scss`
- `themed-demo.component.scss`
- `app.scss`

---

## 📊 Bundle Size Analysis

### All Themes Demo
```
Initial: ~200KB (تمام 48 کامپوننت)
Lazy: هر تم 45KB
```

### Themed Demo
```
Initial: ~360KB (8 کامپوننت)
```

### Classic Demo
```
Initial: ~1.2MB (تمام تم‌ها)
```

---

## 🐛 Troubleshooting

### مشکل: تم‌ها نمایش داده نمی‌شوند
**راه‌حل:** مطمئن شوید که library build شده است
```bash
npm run build:lib
```

### مشکل: Routing کار نمی‌کند
**راه‌حل:** بررسی کنید که `app.routes.ts` به درستی تنظیم شده

### مشکل: Styles بهم ریخته
**راه‌حل:** Cache browser را پاک کنید و دوباره build کنید

---

## 📚 مستندات بیشتر

- [README.md](./README.md) - مستندات اصلی
- [THEMED-COMPONENTS-GUIDE.md](./THEMED-COMPONENTS-GUIDE.md) - راهنمای کامپوننت‌ها
- [QUICK-START.md](./QUICK-START.md) - شروع سریع

---

**نسخه**: 3.0.0  
**تاریخ**: 2026-02-18  
**وضعیت**: ✅ آماده نمایش
