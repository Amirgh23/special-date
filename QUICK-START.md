# راهنمای سریع - Jalali Date Picker

## 🚀 شروع سریع

### نصب وابستگی‌ها
```bash
npm install
```

### اجرای Demo
```bash
npm start
```
سپس به آدرس `http://localhost:4200` بروید.

### Build کردن Library
```bash
npm run build:lib
```

## 🎨 تم‌ها

این پروژه شامل **47 تم** مختلف است که در 7 دسته تقسیم شده‌اند:

### نحوه استفاده از تم‌ها

```typescript
import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <jalali-date-picker 
      [theme]="'material'"
      [(ngModel)]="selectedDate">
    </jalali-date-picker>
  `
})
export class AppComponent {
  selectedDate: string = '';
}
```

### لیست تم‌های موجود

#### System & Material (7)
- `fluent` - Microsoft Fluent Design
- `material` - Google Material Design
- `material-you` - Material You (Material Design 3)
- `hig` - Apple Human Interface Guidelines
- `neumorphism` - Soft UI / Neumorphism
- `glassmorphism` - Glass Effect
- `claymorphism` - Clay Effect

#### Neon & Cyberpunk (6)
- `neon` - Neon Lights
- `synthwave` - Synthwave / Outrun
- `cyberpunk` - Cyberpunk 2077 Style
- `vaporwave` - Vaporwave Aesthetic
- `glitch` - Glitch Effect
- `retrowave` - Retrowave

#### Retro & Vintage (7)
- `win95` - Windows 95
- `retro80s` - 1980s Retro
- `retro90s` - 1990s Retro
- `vintage` - Vintage Style
- `artdeco` - Art Deco
- `midcentury` - Mid-Century Modern
- `retrofuturism` - Retro Futurism

#### Minimal & Modern (5)
- `minimal` - Minimalist
- `modern` - Modern Clean
- `corporate` - Corporate Professional
- `swiss` - Swiss Design
- `brutalism` - Brutalist Design

#### Hand-drawn & Organic (4)
- `paper` - Paper Texture
- `doodle` - Hand-drawn Doodle
- `organic` - Organic Shapes
- `earthy` - Earthy Natural

#### Special & Popular (4)
- `memphis` - Memphis Design
- `bauhaus` - Bauhaus Style
- `steampunk` - Steampunk
- `y2k` - Y2K / Millennium

#### Other Themes (14)
- `terminal` - Terminal / Command Line
- `hud` - Heads-Up Display
- `scifi` - Sci-Fi
- `luxury` - Luxury Gold
- `aurora` - Aurora Borealis
- `desert` - Desert Sand
- `forest` - Forest Green
- `ocean` - Ocean Blue
- `dark` - Dark Mode
- `sunset` - Sunset Colors
- `rose` - Rose Pink
- `pastel` - Pastel Colors
- `midnight` - Midnight Blue
- `monochrome` - Black & White
- `gradient` - Gradient Colors

## 📦 ساختار پروژه

```
special-date/
├── projects/
│   ├── jalali-date-picker/     # کتابخانه اصلی
│   │   └── src/
│   │       └── lib/
│   │           ├── components/  # کامپوننت‌ها
│   │           ├── themes/      # 47 فایل تم
│   │           └── core/        # سرویس‌ها و مدل‌ها
│   └── demo/                    # پروژه نمایشی
└── dist/                        # خروجی build
```

## 🔧 دستورات مفید

```bash
# اجرای demo در حالت development
npm start

# Build کردن library
npm run build:lib

# Build کردن demo
npm run build:demo

# اجرای تست‌ها
npm test

# Lint کردن کد
npm run lint
```

## 🎯 ویژگی‌های کلیدی

- ✅ 47 تم منحصر به فرد
- ✅ تقویم جلالی کامل
- ✅ Responsive Design
- ✅ RTL Support
- ✅ Accessibility
- ✅ TypeScript
- ✅ Angular 21+
- ✅ Standalone Components

## 📱 Responsive

تمام تم‌ها به صورت کامل responsive هستند و در تمام اندازه‌های صفحه نمایش به خوبی کار می‌کنند:

- 📱 Mobile (< 600px)
- 📱 Tablet (600px - 1024px)
- 💻 Desktop (> 1024px)

## 🌐 مرورگرهای پشتیبانی شده

- Chrome (آخرین نسخه)
- Firefox (آخرین نسخه)
- Safari (آخرین نسخه)
- Edge (آخرین نسخه)

## 📚 مستندات بیشتر

- [ALL-THEMES-DOCUMENTATION.md](./ALL-THEMES-DOCUMENTATION.md) - مستندات کامل تمام تم‌ها
- [HOW-TO-SEE-THEMES.md](./HOW-TO-SEE-THEMES.md) - نحوه مشاهده و تست تم‌ها
- [THEME-CATEGORIES.md](./THEME-CATEGORIES.md) - دسته‌بندی کامل تم‌ها
- [API.md](./API.md) - مستندات API
- [EXAMPLES.md](./EXAMPLES.md) - نمونه‌های کد
- [FAQ.md](./FAQ.md) - سوالات متداول

## 🐛 مشکلات شناخته شده

### Calendar زیر کارت‌ها می‌رود
✅ **حل شده**: z-index به 9999 تغییر یافته و calendar روی تمام المان‌ها نمایش داده می‌شود.

### استایل‌ها بهم می‌ریزد
✅ **حل شده**: فایل‌های اضافی حذف شدند و فقط فایل‌های اصلی باقی ماندند.

## 💡 نکات

1. **تغییر تم**: می‌توانید تم را به صورت dynamic تغییر دهید
2. **سفارشی‌سازی**: هر تم قابل سفارشی‌سازی با CSS Variables است
3. **Performance**: تمام تم‌ها بهینه شده‌اند
4. **Accessibility**: تمام تم‌ها از استانداردهای accessibility پیروی می‌کنند

## 🤝 مشارکت

برای مشارکت در پروژه، لطفاً [CONTRIBUTING.md](./CONTRIBUTING.md) را مطالعه کنید.

## 📄 لایسنس

این پروژه تحت لایسنس MIT منتشر شده است. برای اطلاعات بیشتر [LICENSE](./LICENSE) را ببینید.

## 📞 پشتیبانی

اگر سوال یا مشکلی دارید:
1. [Issues](https://github.com/your-repo/issues) را بررسی کنید
2. [FAQ.md](./FAQ.md) را مطالعه کنید
3. Issue جدید ایجاد کنید

---

**نسخه**: 1.0.0  
**آخرین به‌روزرسانی**: 2026-02-18  
**وضعیت**: ✅ پایدار و آماده استفاده
