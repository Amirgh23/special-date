# راهنمای پیاده‌سازی تم‌های پیشرفته

این سند شامل جزئیات فنی دقیق برای پیاده‌سازی هر تم بر اساس تحقیقات از منابع معتبر است.

## 1. Windows 95 Theme
**منابع:** 98.css library, Microsoft Windows User Experience Guidelines

### ویژگی‌های کلیدی:
- بوردرهای 3D با استفاده از سایه‌های روشن و تیره
- بدون border-radius (گوشه‌های کاملاً مربع)
- فونت MS Sans Serif با سایز 11px
- دکمه‌ها: 75px عرض × 23px ارتفاع
- افکت فشرده شدن با تغییر جهت بوردر
- Focus با dotted border داخلی 4px

### تکنیک‌های CSS:
```scss
// 3D Raised Border
border-top: 2px solid #ffffff;
border-left: 2px solid #ffffff;
border-right: 2px solid #000000;
border-bottom: 2px solid #000000;

// 3D Sunken Border (برای حالت فشرده)
border-top: 2px solid #808080;
border-left: 2px solid #808080;
border-right: 2px solid #ffffff;
border-bottom: 2px solid #ffffff;

// Focus State
outline: 1px dotted #000000;
outline-offset: -4px;
```

## 2. Terminal/CRT Theme
**منابع:** CSS-Tricks CRT Tutorial, Retro Terminal Styling

### ویژگی‌های کلیدی:
- رنگ فسفری سبز: #00FF00 یا #22c55e
- افکت scanline با repeating-linear-gradient
- text-shadow برای glow effect
- افکت flicker با animation
- فونت monospace (Courier New, Monaco)
- radial-gradient برای پس‌زمینه درخشان

### تکنیک‌های CSS:
```scss
// Phosphor Glow Background
background: radial-gradient(
  rgba(0, 150, 0, 0.75), 
  black 120%
);

// Text Glow
text-shadow: 
  0 0 5px #C8C8C8,
  0 0 10px #00FF00,
  0 0 20px #00FF00;

// Scanlines
background: repeating-linear-gradient(
  0deg,
  rgba(0, 0, 0, 0.15),
  rgba(0, 0, 0, 0.15) 1px,
  transparent 1px,
  transparent 2px
);

// CRT Flicker
@keyframes flicker {
  0% { opacity: 0.97; }
  50% { opacity: 1; }
  100% { opacity: 0.97; }
}
```

## 3. Glassmorphism Theme
**منابع:** Modern UI Design Trends, Backdrop-filter Documentation

### ویژگی‌های کلیدی:
- backdrop-filter: blur(10px-20px)
- پس‌زمینه نیمه‌شفاف: rgba(255, 255, 255, 0.1-0.2)
- بوردر نازک روشن: rgba(255, 255, 255, 0.3)
- box-shadow نرم برای عمق
- border-radius متوسط تا زیاد

### تکنیک‌های CSS:
```scss
// Frosted Glass Effect
background: rgba(255, 255, 255, 0.1);
backdrop-filter: blur(10px);
-webkit-backdrop-filter: blur(10px);
border: 1px solid rgba(255, 255, 255, 0.3);
box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);

// Enhanced Depth
box-shadow: 
  0 8px 32px rgba(0, 0, 0, 0.1),
  inset 0 1px 0 rgba(255, 255, 255, 0.5);
```

## 4. Neon/Cyberpunk Theme
**منابع:** Neon Morphism CSS, Cyberpunk UI Design

### ویژگی‌های کلیدی:
- چندین لایه text-shadow برای glow
- box-shadow با رنگ‌های neon
- انیمیشن pulse برای افکت زنده
- رنگ‌های vibrant: cyan, magenta, purple
- فونت‌های futuristic (Orbitron, Rajdhani)

### تکنیک‌های CSS:
```scss
// Multi-layer Neon Glow
text-shadow:
  0 0 7px #fff,
  0 0 10px #fff,
  0 0 21px #fff,
  0 0 42px #0fa,
  0 0 82px #0fa,
  0 0 92px #0fa,
  0 0 102px #0fa,
  0 0 151px #0fa;

// Neon Box Glow
box-shadow:
  0 0 10px rgba(168, 85, 247, 0.6),
  0 0 20px rgba(168, 85, 247, 0.4),
  0 0 30px rgba(168, 85, 247, 0.2);

// Animated Border
background: linear-gradient(
  45deg,
  #a855f7, #22d3ee, #f472b6, #a855f7
);
background-size: 400% 400%;
animation: neon-border 4s ease infinite;
```

## 5. Paper/Notebook Theme
**منابع:** CSS-Tricks Notebook Design, Lined Paper CSS

### ویژگی‌های کلیدی:
- خطوط افقی با repeating-linear-gradient
- خط حاشیه قرمز عمودی
- فونت handwritten (Kalam, Patrick Hand)
- بافت کاغذ با radial-gradient
- رنگ کرم: #fffef7

### تکنیک‌های CSS:
```scss
// Notebook Lines
background: repeating-linear-gradient(
  0deg,
  transparent,
  transparent 27px,
  #e8e8e8 27px,
  #e8e8e8 28px
);

// Red Margin Line
border-left: 2px solid #ffaa9f;
margin-left: 40px;

// Paper Texture
background-image: 
  radial-gradient(circle at 20% 30%, rgba(0, 0, 0, 0.01) 0%, transparent 50%),
  radial-gradient(circle at 80% 70%, rgba(0, 0, 0, 0.01) 0%, transparent 50%);

// Dotted Underline for Items
border-bottom: 1px dotted #ccc;
```

## 6. Luxury/Gold Theme
**منابع:** Premium UI Design, Gold Gradient CSS

### ویژگی‌های کلیدی:
- گرادیانت طلایی: #d4af37 to #b8860b
- سایه‌های نرم و عمیق
- فونت serif elegant (Playfair Display, Cinzel)
- انیمیشن shimmer/shine
- inset highlights برای جلوه براق

### تکنیک‌های CSS:
```scss
// Gold Gradient
background: linear-gradient(
  135deg,
  #d4af37 0%,
  #b8860b 100%
);

// Shimmer Animation
background: linear-gradient(
  90deg,
  transparent 0%,
  rgba(212, 175, 55, 0.3) 50%,
  transparent 100%
);
background-size: 200% 100%;
animation: shimmer 3s ease-in-out infinite;

// Luxury Shadow
box-shadow:
  0 20px 60px rgba(0, 0, 0, 0.5),
  0 0 40px rgba(212, 175, 55, 0.2),
  inset 0 1px 0 rgba(212, 175, 55, 0.3);
```

## نکات مهم پیاده‌سازی:

1. **استفاده از CSS Variables** برای مدیریت آسان رنگ‌ها
2. **Fallback** برای backdrop-filter (Safari قدیمی)
3. **Performance**: استفاده از transform به جای position
4. **Accessibility**: حفظ contrast ratio مناسب
5. **Animation Performance**: استفاده از will-change برای انیمیشن‌های سنگین

## منابع اضافی:
- [98.css Documentation](https://jdan.github.io/98.css/)
- [CSS-Tricks Terminal Styling](https://css-tricks.com/old-timey-terminal-styling/)
- [Glassmorphism Generator](https://hype4.academy/tools/glassmorphism-generator)
- [Neon Text Effects](https://css-tricks.com/how-to-create-neon-text-with-css/)
- [Notebook CSS Design](https://css-tricks.com/how-to-create-a-notebook-design-with-css/)
