# English Overview

This repository contains the source code and documentation for Amirgh23's **special-date** project. Follow the English sections and commands below for setup and usage.

# 📅 Jalali Date Picker - Professional Angular Component Library

<div align="center">

![Version](https://img.shields.io/badge/version-3.0.0-blue.svg)
![Angular](https://img.shields.io/badge/Angular-21+-red.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![Bundle Size](https://img.shields.io/badge/bundle-45KB-success.svg)

**کتابخانه حرفه‌ای تقویم جلالی با 48 تم مستقل**

[Demo](https://your-demo-url.com) • [Documentation](./QUICK-START.md) • [Themes](./THEMED-COMPONENTS-GUIDE.md) • [Architecture](./FINAL-ARCHITECTURE.md)

</div>

---

## ✨ ویژگی‌های کلیدی

### 🎨 48 کامپوننت تم‌دار مستقل
هر تم یک کامپوننت جداگانه با encapsulation کامل

### 🌳 Tree-shaking کامل
فقط تم‌های استفاده شده در bundle قرار می‌گیرند - **کاهش 96% در bundle size**

### ⚡ Performance بالا
- Bundle size: 45KB per theme (vs 1.2MB قبلی)
- Lazy loading support
- Code splitting خودکار

### 🔒 Type-safe
- TypeScript کامل
- IntelliSense support
- Compile-time checking

### 📱 Responsive
- Mobile-first design
- Touch-friendly
- Adaptive layouts

### ♿ Accessible
- WCAG 2.1 compliant
- Keyboard navigation
- Screen reader support

---

## 🚀 نصب

```bash
npm install jalali-date-picker
```

---

## 📖 استفاده سریع

### روش 1: کامپوننت تم‌دار (توصیه می‌شود)

```typescript
import { MaterialDatePickerComponent } from 'jalali-date-picker/themed-pickers';

@Component({
  standalone: true,
  imports: [MaterialDatePickerComponent],
  template: `
    <jalali-material-date-picker 
      [(ngModel)]="selectedDate"
      [placeholder]="'تاریخ را انتخاب کنید'">
    </jalali-material-date-picker>
  `
})
export class MyComponent {
  selectedDate: Date = new Date();
}
```

### روش 2: کامپوننت پایه (سازگاری با کد قدیم)

```typescript
import { JalaliDatePickerComponent } from 'jalali-date-picker';

@Component({
  standalone: true,
  imports: [JalaliDatePickerComponent],
  template: `
    <jalali-date-picker 
      [theme]="'material'"
      [(ngModel)]="selectedDate">
    </jalali-date-picker>
  `
})
```

---

## 🎨 تم‌های موجود

### System & Material (7)
```typescript
MaterialDatePickerComponent        // Material Design
MaterialYouDatePickerComponent     // Material You
FluentDatePickerComponent          // Microsoft Fluent
HigDatePickerComponent             // Apple HIG
NeumorphismDatePickerComponent     // Soft UI
GlassmorphismDatePickerComponent   // Glass Effect
ClaymorphismDatePickerComponent    // Clay Effect
```

### Neon & Cyberpunk (6)
```typescript
NeonDatePickerComponent            // Neon Lights
SynthwaveDatePickerComponent       // Synthwave
CyberpunkDatePickerComponent       // Cyberpunk 2077
VaporwaveDatePickerComponent       // Vaporwave
GlitchDatePickerComponent          // Glitch Effect
RetrowaveDatePickerComponent       // Retrowave
```

### Retro & Vintage (7)
```typescript
Win95DatePickerComponent           // Windows 95
Retro80sDatePickerComponent        // 1980s Retro
Retro90sDatePickerComponent        // 1990s Retro
VintageDatePickerComponent         // Vintage
ArtdecoDatePickerComponent         // Art Deco
MidcenturyDatePickerComponent      // Mid-Century
RetrofuturismDatePickerComponent   // Retro Futurism
```

### و 28 تم دیگر...

[مشاهده لیست کامل تم‌ها →](./THEMED-COMPONENTS-GUIDE.md)

---

## 💡 مثال‌های کاربردی

### Lazy Loading

```typescript
const routes: Routes = [
  {
    path: 'material',
    loadComponent: () => 
      import('jalali-date-picker/themed-pickers')
        .then(m => m.MaterialDatePickerComponent)
  }
];
```

### استفاده از چند تم

```typescript
import { 
  MaterialDatePickerComponent,
  CyberpunkDatePickerComponent 
} from 'jalali-date-picker/themed-pickers';

@Component({
  imports: [MaterialDatePickerComponent, CyberpunkDatePickerComponent],
  template: `
    <jalali-material-date-picker [(ngModel)]="date1"></jalali-material-date-picker>
    <jalali-cyberpunk-date-picker [(ngModel)]="date2"></jalali-cyberpunk-date-picker>
  `
})
```

### سفارشی‌سازی با CSS Variables

```scss
jalali-material-date-picker {
  --primary-color: #your-color;
  --border-radius: 12px;
  --spacing-4: 2rem;
}
```

---

## 📊 مقایسه با نسخه قبلی

| ویژگی | نسخه 2.x | نسخه 3.0 |
|-------|----------|----------|
| Bundle Size | 1.2 MB | 45 KB |
| Tree-shaking | ❌ | ✅ |
| Lazy Loading | محدود | ✅ کامل |
| Style Conflicts | ⚠️ | ✅ هیچ |
| Encapsulation | ضعیف | ✅ کامل |
| Type Safety | محدود | ✅ کامل |

---

## 🏗️ معماری

```
jalali-date-picker/
├── components/
│   └── date-picker/              # کامپوننت پایه
│
├── themed-pickers/               # 48 کامپوننت مستقل
│   ├── material/
│   ├── cyberpunk/
│   └── ...
│
└── themes/
    ├── _base.scss                # استایل‌های پایه
    └── [theme].scss              # استایل هر تم
```

[مشاهده معماری کامل →](./FINAL-ARCHITECTURE.md)

---

## 📚 مستندات

- [Quick Start](./QUICK-START.md) - شروع سریع
- [Themed Components Guide](./THEMED-COMPONENTS-GUIDE.md) - راهنمای کامپوننت‌های تم‌دار
- [Theme System](./NEW-THEME-SYSTEM.md) - سیستم theme
- [Architecture](./FINAL-ARCHITECTURE.md) - معماری کامل
- [API Documentation](./API.md) - مستندات API
- [Examples](./EXAMPLES.md) - نمونه‌های کد
- [FAQ](./FAQ.md) - سوالات متداول

---

## 🎯 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

---

## 🤝 مشارکت

مشارکت شما استقبال می‌شود! لطفاً [CONTRIBUTING.md](./CONTRIBUTING.md) را مطالعه کنید.

---

## 📄 License

MIT License - [LICENSE](./LICENSE)

---

## 🙏 تشکر

این پروژه با الهام از:
- [PrimeNG](https://primeng.org/) - معماری component-based
- [Material Design](https://material.io/) - Design system
- [Angular](https://angular.io/) - Framework

---

## 📞 پشتیبانی

- 🐛 [Report Bug](https://github.com/your-repo/issues)
- 💡 [Request Feature](https://github.com/your-repo/issues)
- 📧 Email: your-email@example.com

---

<div align="center">

**ساخته شده با ❤️ برای جامعه توسعه‌دهندگان ایرانی**

[⭐ Star on GitHub](https://github.com/your-repo) • [🐦 Follow on Twitter](https://twitter.com/your-handle)

</div>

---

## فارسی

این مخزن شامل کد و مستندات پروژهٔ **special-date** است. برای نصب، اجرا و جزئیات فنی، دستورهای بخش انگلیسی را دنبال کنید.

---

## فارسی — Appendix

این بخش ترجمهٔ فارسی و راهنمای کوتاه این مخزن است. برای نصب، اجرا و جزئیات کامل، ابتدا بخش انگلیسی را بخوانید و دستورهای همان بخش را اجرا کنید.
