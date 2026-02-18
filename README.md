# 📅 تقویم جلالی انگولار - Jalali Date Picker

<div align="center">

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![Angular](https://img.shields.io/badge/Angular-21.0-red.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

یک کتابخانه انگولار کامل و حرفه‌ای برای کار با تاریخ جلالی، میلادی و قمری

[نمایش زنده](#) | [مستندات](#) | [نصب](#نصب) | [مثال‌ها](#استفاده)

</div>

---

## ✨ ویژگی‌های اصلی

### 🌍 پشتیبانی از سه تقویم
- **تقویم جلالی (شمسی)**: تقویم رسمی ایران
- **تقویم میلادی (گرگوریان)**: تقویم بین‌المللی
- **تقویم قمری (هجری)**: تقویم اسلامی

### 🎨 بیش از 20 تم شگفت‌انگیز
- **Sci-Fi**: تم آینده‌نگر با افکت‌های نئون
- **Glassmorphism**: تم شیشه‌ای با شفافیت
- **HUD**: تم نمایشگر سبز رنگ
- **Windows 95**: تم کلاسیک رترو
- **Minimal**: تم ساده و مدرن
- **Neon**: تم نئونی با کنتراست بالا
- **Aurora**: تم شفق قطبی
- **Ocean**: تم اقیانوسی آرام
- **Terminal**: تم ترمینال با سبز فسفری
- و 10+ تم دیگر...

### 🌙 حالت تاریک/روشن
- پشتیبانی کامل از Dark Mode
- تغییر خودکار بین تم‌های روشن و تاریک
- ذخیره تنظیمات در localStorage

### 📅 حالت‌های انتخاب مختلف
- **تک تاریخ**: انتخاب یک تاریخ ساده
- **بازه تاریخ**: انتخاب تاریخ شروع و پایان
- **چند تاریخ**: انتخاب چند تاریخ غیرمرتبط

### 🎯 تعطیلات و رویدادها
- نمایش خودکار تعطیلات رسمی ایران
- نمایش تعطیلات غیررسمی
- امکان افزودن رویدادهای سفارشی
- نمایش اطلاعات کامل هر روز

### ⚡ عملکرد بالا
- بهینه‌سازی شده برای عملکرد بالا
- استفاده از OnPush Change Detection
- کش کردن محاسبات
- Bundle size کوچک

### 🎨 سفارشی‌سازی کامل
- انتخاب رنگ دلخواه
- ایجاد تم‌های سفارشی
- فرمت‌های مختلف خروجی
- پالت‌های رنگی پیشفرض

### ♿ دسترسی‌پذیری
- پشتیبانی کامل از ARIA labels
- ناوبری با کیبورد
- پشتیبانی از صفحه‌خوان
- طراحی واکنش‌گرا

---

## 📦 نصب

```bash
npm install jalali-date-picker
```

یا با yarn:

```bash
yarn add jalali-date-picker
```

---

## 🚀 استفاده

### 1. Import در ماژول

```typescript
import { JalaliDatePickerModule } from 'jalali-date-picker';

@NgModule({
  imports: [
    JalaliDatePickerModule
  ]
})
export class AppModule { }
```

### 2. استفاده در کامپوننت

```typescript
import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <jalali-date-picker 
      [selectedDate]="selectedDate"
      (dateSelect)="onDateSelect($event)"
    ></jalali-date-picker>
  `
})
export class AppComponent {
  selectedDate: Date = new Date();

  onDateSelect(date: Date) {
    console.log('Selected date:', date);
  }
}
```

### 3. انتخاب بازه تاریخ

```typescript
<jalali-date-picker 
  [selectionMode]="'range'"
  [selectedRange]="selectedRange"
  (rangeSelect)="onRangeSelect($event)"
></jalali-date-picker>
```

```typescript
selectedRange: DateRange = { start: null, end: null };

onRangeSelect(range: DateRange) {
  console.log('Selected range:', range);
}
```

### 4. انتخاب چند تاریخ

```typescript
<jalali-date-picker 
  [selectionMode]="'multiple'"
  [selectedDates]="selectedDates"
  (multipleSelect)="onMultipleSelect($event)"
></jalali-date-picker>
```

```typescript
selectedDates: Date[] = [];

onMultipleSelect(dates: Date[]) {
  console.log('Selected dates:', dates);
}
```

---

## 🎨 تنظیم تم

### استفاده از تم‌های پیشفرض

```typescript
import { ThemeService } from 'jalali-date-picker';

constructor(private themeService: ThemeService) {
  // تنظیم تم Sci-Fi
  const scifiTheme = this.themeService.getThemes().find(t => t.name === 'scifi');
  this.themeService.setTheme(scifiTheme);
}
```

### ایجاد تم سفارشی

```typescript
const customTheme: ThemeConfig = {
  name: 'custom',
  displayName: 'تم سفارشی',
  isDark: false,
  colors: {
    primary: '#ff6b6b',
    secondary: '#4ecdc4',
    accent: '#ffe66d',
    background: '#ffffff',
    text: '#2d3436',
    gradient: 'linear-gradient(135deg, #ff6b6b 0%, #4ecdc4 100%)',
    shadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    border: '#dfe6e9'
  },
  // ... سایر تنظیمات
};

this.themeService.setTheme(customTheme);
```

### تغییر رنگ‌ها

```typescript
// تغییر رنگ اصلی
this.themeService.setPrimaryColor('#ff6b6b');

// تغییر رنگ ثانویه
this.themeService.setSecondaryColor('#4ecdc4');

// تغییر رنگ تاکیدی
this.themeService.setAccentColor('#ffe66d');
```

---

## 🔧 API

### Input Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `selectedDate` | `Date` | `new Date()` | تاریخ انتخاب شده |
| `selectionMode` | `'single' \| 'range' \| 'multiple'` | `'single'` | حالت انتخاب |
| `selectedRange` | `DateRange` | `null` | بازه انتخاب شده |
| `selectedDates` | `Date[]` | `[]` | تاریخ‌های انتخاب شده |
| `minDate` | `Date` | `null` | حداقل تاریخ قابل انتخاب |
| `maxDate` | `Date` | `null` | حداکثر تاریخ قابل انتخاب |
| `calendarType` | `'jalali' \| 'gregorian' \| 'hijri'` | `'jalali'` | نوع تقویم |

### Output Events

| Event | Type | Description |
|-------|------|-------------|
| `dateSelect` | `EventEmitter<Date>` | رویداد انتخاب تاریخ |
| `rangeSelect` | `EventEmitter<DateRange>` | رویداد انتخاب بازه |
| `multipleSelect` | `EventEmitter<Date[]>` | رویداد انتخاب چند تاریخ |
| `calendarTypeChange` | `EventEmitter<CalendarType>` | رویداد تغییر نوع تقویم |

---

## 🛠️ سرویس‌ها

### JalaliDateService

```typescript
import { JalaliDateService } from 'jalali-date-picker';

constructor(private jalaliDateService: JalaliDateService) {}

// تبدیل میلادی به جلالی
const jalaliDate = this.jalaliDateService.gregorianToJalali(new Date());
console.log(jalaliDate.formatted); // "1404/11/29"

// تبدیل جلالی به میلادی
const gregorianDate = this.jalaliDateService.jalaliToGregorian(1404, 11, 29);

// تبدیل میلادی به قمری
const hijriDate = this.jalaliDateService.gregorianToHijri(new Date());

// دریافت اطلاعات کامل روز
const dayInfo = this.jalaliDateService.getDayInfo(new Date());
console.log(dayInfo);
```

### ThemeService

```typescript
import { ThemeService } from 'jalali-date-picker';

constructor(private themeService: ThemeService) {}

// دریافت لیست تم‌ها
const themes = this.themeService.getThemes();

// تنظیم تم
this.themeService.setTheme(themes[0]);

// تغییر به حالت تاریک/روشن
this.themeService.toggleDarkMode();

// ریست تنظیمات
this.themeService.resetTheme();
```

### HolidaysService

```typescript
import { HolidaysService } from 'jalali-date-picker';

constructor(private holidaysService: HolidaysService) {}

// بررسی تعطیل بودن
const isHoliday = this.holidaysService.isOfficialHoliday(new Date());

// دریافت اطلاعات تعطیل
const holidayInfo = this.holidaysService.getHolidayInfo(new Date());
```

---

## 🎯 مثال‌های کاربردی

### فرم ثبت‌نام با تاریخ تولد

```typescript
<form [formGroup]="registerForm">
  <jalali-date-picker 
    formControlName="birthDate"
    [maxDate]="today"
  ></jalali-date-picker>
</form>
```

### انتخاب بازه تاریخ برای رزرو

```typescript
<jalali-date-picker 
  [selectionMode]="'range'"
  [minDate]="today"
  (rangeSelect)="onReservationSelect($event)"
></jalali-date-picker>
```

### تقویم با تم سفارشی

```typescript
<jalali-date-picker 
  [selectedDate]="selectedDate"
  [calendarType]="'jalali'"
  (dateSelect)="onDateSelect($event)"
></jalali-date-picker>
```

---

## 📱 پشتیبانی از مرورگرها

- Chrome (آخرین نسخه)
- Firefox (آخرین نسخه)
- Safari (آخرین نسخه)
- Edge (آخرین نسخه)
- Opera (آخرین نسخه)

---

## 🤝 مشارکت

مشارکت شما در بهبود این پروژه بسیار ارزشمند است!

1. Fork کنید
2. یک branch جدید بسازید (`git checkout -b feature/amazing-feature`)
3. تغییرات خود را commit کنید (`git commit -m 'Add some amazing feature'`)
4. به branch خود push کنید (`git push origin feature/amazing-feature`)
5. یک Pull Request باز کنید

---

## 📄 لایسنس

این پروژه تحت لایسنس MIT منتشر شده است.

---

## 👨‍💻 نویسنده

**امیررضا غفاریان**

- GitHub: [@amirreza-ghaffarian](https://github.com)
- Email: [email@example.com](mailto:email@example.com)

---

## 🙏 تشکر

از تمام کسانی که در توسعه این پروژه مشارکت داشته‌اند، تشکر می‌کنیم.

---

<div align="center">

ساخته شده با ❤️ برای جامعه توسعه‌دهندگان ایرانی

[⬆ بازگشت به بالا](#-تقویم-جلالی-انگولار---jalali-date-picker)

</div>
