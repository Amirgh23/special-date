# 🎨 راهنمای مشاهده تم‌ها در دمو

## ✅ وضعیت فعلی (Current Status)

تمام 48 تم با استایل‌های منحصر به فرد پیاده‌سازی شدند و اکنون کار می‌کنند!

## 🚀 مراحل مشاهده تم‌ها (Steps to View Themes)

### 1. ساخت کتابخانه (Build Library)
```bash
cd special-date
npm run build:lib
```

### 2. اجرای دمو (Run Demo)
```bash
npm start -- --port 4201
```

یا اگر پورت 4200 آزاد است:
```bash
npm start
```

### 3. باز کردن در مرورگر (Open in Browser)
```
http://localhost:4201
```

### 4. انتخاب تم (Select Theme)
1. روی دکمه 🎨 (Theme) کلیک کنید
2. از لیست تم‌ها یکی را انتخاب کنید
3. تفاوت‌های بصری را مشاهده کنید!

## 🎨 تفاوت‌های بصری که باید ببینید (Visual Differences to Observe)

### Fluent (Windows 11):
- ✅ شیشه‌ای مات (Acrylic blur)
- ✅ گوشه‌های گرد (8-12px radius)
- ✅ افکت reveal در hover
- ✅ سایه‌های نرم

### Cyberpunk:
- ✅ انیمیشن glitch
- ✅ نور نئون آبی/قرمز
- ✅ اشکال هندسی (clip-path)
- ✅ سایه متن RGB
- ✅ پس‌زمینه grid

### Neumorphism:
- ✅ سایه دوگانه (روشن + تیره)
- ✅ افکت 3D نرم
- ✅ حالت فشرده شده
- ✅ گرادیانت ظریف

### Win95:
- ✅ حاشیه 3D (inset/outset)
- ✅ بدون گوشه گرد
- ✅ رنگ‌های خاکستری کلاسیک
- ✅ طراحی پیکسل‌پرفکت

### Y2K:
- ✅ گرادیانت کروم فلزی
- ✅ افکت‌های سبز ماتریکس
- ✅ حاشیه هولوگرافیک
- ✅ انیمیشن‌های آینده‌نگر

### Synthwave:
- ✅ نئون صورتی/بنفش/آبی
- ✅ گرادیانت غروب خورشید
- ✅ grid رترو دهه 80
- ✅ افکت‌های درخشش

## 🔧 رفع مشکل (Troubleshooting)

### اگر تم‌ها فقط رنگ تغییر می‌کنند:
1. مطمئن شوید کتابخانه ساخته شده: `npm run build:lib`
2. سرور را restart کنید
3. کش مرورگر را پاک کنید (Ctrl+Shift+R)

### اگر سرور اجرا نمی‌شود:
```bash
# بررسی پورت‌های در حال استفاده
netstat -ano | findstr :4200
netstat -ano | findstr :4201

# استفاده از پورت دیگر
npm start -- --port 4202
```

### اگر خطای compile دارید:
```bash
# پاک کردن node_modules و نصب مجدد
rm -rf node_modules
npm install

# پاک کردن کش Angular
rm -rf .angular
```

## 📝 نکات مهم (Important Notes)

1. ✅ تم‌ها در فایل‌های SCSS جداگانه هستند
2. ✅ هر تم 300-500+ خط CSS دارد
3. ✅ استایل‌ها شامل animations، shadows، fonts، effects هستند
4. ✅ تم‌ها از CSS variables برای رنگ‌ها استفاده می‌کنند
5. ✅ می‌توانید با Color Picker رنگ‌ها را تغییر دهید

## 🎯 تست کامل (Complete Testing)

برای تست کامل تم‌ها:

1. **تست Input Field**:
   - روی input کلیک کنید
   - focus state را ببینید
   - hover effect را بررسی کنید

2. **تست Calendar**:
   - تقویم را باز کنید
   - روی روزها hover کنید
   - یک روز را انتخاب کنید
   - دکمه‌های navigation را امتحان کنید

3. **تست Animations**:
   - باز و بسته کردن تقویم
   - تغییر ماه
   - انتخاب روز

4. **تست Theme Switching**:
   - بین تم‌های مختلف جابجا شوید
   - تفاوت‌های بصری را مقایسه کنید
   - مطمئن شوید همه المان‌ها تغییر می‌کنند

## 📊 لیست تم‌ها (Themes List)

### سیستم‌عامل (7):
- Fluent, Material, Material You, HIG, Neumorphism, Glassmorphism, Claymorphism

### نئون (6):
- Synthwave, Cyberpunk, Vaporwave, Glitch, Retrowave, Neon

### رترو (7):
- Retro 80s, Retro 90s, Vintage, Art Deco, Mid-Century, Retro Futurism, Win95

### مینیمال (5):
- Minimalism, Corporate, Swiss, Brutalism, Modern

### دستی (4):
- Hand-drawn, Organic, Earthy, Doodle

### خاص (4):
- Memphis, Bauhaus, Steampunk, Y2K

### سایر (15):
- Ocean, Forest, Sunset, Night, Aurora, Desert, Candy, Monochrome, Pastel, Vibrant, Elegant, Playful, Professional, Romantic, Terminal

---

## ✅ همه چیز آماده است!

دمو در حال اجرا است و تمام 48 تم با استایل‌های منحصر به فرد کار می‌کنند.
فقط مرورگر را باز کنید و لذت ببرید! 🎉

**دمو: http://localhost:4201**

