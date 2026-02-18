# 🎨 Jalali Date Picker Themes

مجموعه کامل 48 تم منحصر به فرد برای Jalali Date Picker

## 🚀 شروع سریع

```typescript
import { JalaliDatePickerComponent } from 'jalali-date-picker';

// استفاده از تم
<jalali-date-picker theme="fluent"></jalali-date-picker>
```

## 📋 لیست تم‌ها

### 🖥️ سیستم‌عامل و متریال (7)
- `fluent` - Windows 11 Acrylic
- `material` - Google Material Design
- `material-you` - Material You Dynamic
- `hig` - Apple Human Interface
- `neumorphism` - Soft 3D Shadows
- `glassmorphism` - Frosted Glass
- `claymorphism` - Clay-like

### 🌈 نئون و سایبرپانک (6)
- `neon` - Bright Glow
- `synthwave` - 80s Sunset
- `cyberpunk` - Glitch Effects
- `vaporwave` - Pink Dreamy
- `glitch` - RGB Shift
- `retrowave` - Colorful Neon

### 🕰️ رترو و وینتیج (7)
- `win95` - Windows 95
- `retro80s` - Pixel Arcade
- `retro90s` - Grunge Web 1.0
- `vintage` - Sepia Paper
- `artdeco` - Gold 1920s
- `midcentury` - 50s/60s
- `retrofuturism` - Space Age

### 🎯 مینیمال و مدرن (5)
- `minimal` - Black/White
- `modern` - Contemporary
- `corporate` - Business Blue
- `swiss` - Grid Helvetica
- `brutalism` - Raw Anti-design

### 🌿 دستی و ارگانیک (4)
- `paper` - Notebook
- `doodle` - Sketch
- `organic` - Blob Shapes
- `earthy` - Natural Eco

### ✨ خاص و پرطرفدار (4)
- `memphis` - 80s Patterns
- `bauhaus` - Modernist
- `steampunk` - Victorian
- `y2k` - Chrome 2000s

### 🎨 سایر تم‌ها (15)
- `terminal` - CRT Green
- `hud` - Heads-up Display
- `scifi` - Holographic
- `luxury` - Gold Elegant
- `aurora` - Northern Lights
- `desert` - Sand Dunes
- `forest` - Lush Green
- `ocean` - Calm Waters
- `dark` - Dark Mode
- `sunset` - Warm Colors
- `rose` - Pink Romantic
- `pastel` - Soft Colors
- `midnight` - Deep Blue
- `monochrome` - B&W
- `gradient` - Colorful

## 💡 نمونه‌های استفاده

### تغییر دینامیک تم
```typescript
picker.setTheme('cyberpunk');
```

### سفارشی‌سازی رنگ‌ها
```scss
.fluent-theme {
  --primary-color: #your-color;
  --border-radius-md: 20px;
}
```

### ایجاد تم سفارشی
```scss
.my-theme {
  @extend .fluent-theme;
  --primary-color: #ff6b6b;
}
```

## 📚 مستندات کامل

برای اطلاعات بیشتر:
- [ALL-THEMES-DOCUMENTATION.md](../../../../../ALL-THEMES-DOCUMENTATION.md)
- [THEME-CATEGORIES.md](../../../../../THEME-CATEGORIES.md)
- [FINAL-THEMES-SUMMARY.md](../../../../../FINAL-THEMES-SUMMARY.md)

## 🎨 پیش‌نمایش

هر تم شامل:
- ✅ رنگ‌های منحصر به فرد
- ✅ انیمیشن‌های اختصاصی
- ✅ فونت‌های مناسب
- ✅ افکت‌های ویژه
- ✅ حالت‌های تعاملی

## 🔧 ساختار فایل‌ها

```
themes/
├── index.scss                 # Main import
├── global-styles.scss         # Base styles
├── animations.scss            # Animations
├── utilities.scss             # Helpers
├── [theme-name]-theme.scss    # Individual themes
```

## 📊 مقایسه تم‌ها

| تم | افکت | مناسب برای |
|-----|------|------------|
| Fluent | Acrylic | Modern apps |
| Cyberpunk | Glitch | Games |
| Neumorphism | 3D | Soft UI |
| Win95 | Retro | Nostalgia |

## 🚀 Performance

- CSS Variables
- Hardware acceleration
- Optimized animations
- Minimal repaints

## ♿ Accessibility

- Focus states
- Contrast ratios
- Keyboard navigation
- Screen reader support

---

**Version**: 2.0.0  
**Status**: Production Ready  
**Total Themes**: 48
