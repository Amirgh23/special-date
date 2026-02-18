# 📚 API Documentation

مستندات کامل API کتابخانه تقویم جلالی انگولار

---

## 📑 فهرست مطالب

- [Components](#components)
- [Services](#services)
- [Models](#models)
- [Directives](#directives)
- [Pipes](#pipes)
- [Utilities](#utilities)

---

## Components

### JalaliDatePickerComponent

کامپوننت اصلی برای انتخاب تاریخ

#### Selector
```typescript
jalali-date-picker
```

#### Inputs

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `selectedDate` | `Date` | `new Date()` | تاریخ انتخاب شده |
| `selectionMode` | `'single' \| 'range' \| 'multiple'` | `'single'` | حالت انتخاب |
| `selectedRange` | `DateRange \| null` | `null` | بازه تاریخ انتخاب شده |
| `selectedDates` | `Date[]` | `[]` | آرایه تاریخ‌های انتخاب شده |
| `minDate` | `Date \| null` | `null` | حداقل تاریخ قابل انتخاب |
| `maxDate` | `Date \| null` | `null` | حداکثر تاریخ قابل انتخاب |
| `calendarType` | `'jalali' \| 'gregorian' \| 'hijri'` | `'jalali'` | نوع تقویم |
| `isDisabled` | `boolean` | `false` | غیرفعال کردن کامپوننت |

#### Outputs

| Event | Type | Description |
|-------|------|-------------|
| `dateSelect` | `EventEmitter<Date>` | رویداد انتخاب تاریخ |
| `rangeSelect` | `EventEmitter<DateRange>` | رویداد انتخاب بازه |
| `multipleSelect` | `EventEmitter<Date[]>` | رویداد انتخاب چند تاریخ |
| `calendarTypeChange` | `EventEmitter<CalendarType>` | رویداد تغییر نوع تقویم |
| `monthChange` | `EventEmitter<{year: number, month: number}>` | رویداد تغییر ماه |

#### Methods

| Method | Parameters | Return | Description |
|--------|------------|--------|-------------|
| `openCalendar()` | - | `void` | باز کردن تقویم |
| `toggleCalendar()` | - | `void` | تغییر وضعیت تقویم |
| `toggleThemeSelector()` | - | `void` | تغییر وضعیت انتخاب‌گر تم |

#### Example

```typescript
<jalali-date-picker
  [selectedDate]="myDate"
  [selectionMode]="'single'"
  [minDate]="minDate"
  [maxDate]="maxDate"
  (dateSelect)="onDateSelect($event)"
  (calendarTypeChange)="onCalendarChange($event)"
></jalali-date-picker>
```

---

### JalaliCalendarComponent

کامپوننت نمایش تقویم

#### Selector
```typescript
jalali-calendar
```

#### Inputs

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `calendarType` | `'jalali' \| 'gregorian' \| 'hijri'` | `'jalali'` | نوع تقویم |
| `selectedDate` | `Date` | - | تاریخ انتخاب شده |
| `selectionMode` | `SelectionMode` | `'single'` | حالت انتخاب |
| `selectedRange` | `DateRange \| null` | `null` | بازه انتخاب شده |
| `selectedDates` | `Date[]` | `[]` | تاریخ‌های انتخاب شده |
| `minDate` | `Date \| null` | `null` | حداقل تاریخ |
| `maxDate` | `Date \| null` | `null` | حداکثر تاریخ |

#### Outputs

| Event | Type | Description |
|-------|------|-------------|
| `dateSelect` | `EventEmitter<Date>` | رویداد انتخاب تاریخ |
| `monthChange` | `EventEmitter<{year: number, month: number}>` | رویداد تغییر ماه |

#### Methods

| Method | Parameters | Return | Description |
|--------|------------|--------|-------------|
| `goToToday()` | - | `void` | رفتن به تاریخ امروز |
| `goToDate(date: Date)` | `date: Date` | `void` | رفتن به تاریخ مشخص |
| `previousMonth()` | - | `void` | رفتن به ماه قبل |
| `nextMonth()` | - | `void` | رفتن به ماه بعد |

---

### CalendarSwitchComponent

کامپوننت تغییر نوع تقویم

#### Selector
```typescript
jalali-calendar-switch
```

#### Inputs

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `calendarType` | `'jalali' \| 'gregorian' \| 'hijri'` | `'jalali'` | نوع تقویم فعلی |

#### Outputs

| Event | Type | Description |
|-------|------|-------------|
| `calendarChange` | `EventEmitter<CalendarType>` | رویداد تغییر تقویم |

---

### ThemeSelectorComponent

کامپوننت انتخاب تم

#### Selector
```typescript
jalali-theme-selector
```

#### Inputs

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `showCloseButton` | `boolean` | `false` | نمایش دکمه بستن |

#### Outputs

| Event | Type | Description |
|-------|------|-------------|
| `closed` | `EventEmitter<void>` | رویداد بستن |

---

### ColorPickerComponent

کامپوننت انتخاب رنگ

#### Selector
```typescript
jalali-color-picker
```

#### Outputs

| Event | Type | Description |
|-------|------|-------------|
| `paletteChange` | `EventEmitter<ColorPalette>` | رویداد تغییر پالت رنگی |

---

### DayInfoModalComponent

کامپوننت نمایش اطلاعات روز

#### Selector
```typescript
jalali-day-info-modal
```

#### Inputs

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `dayInfo` | `DayInfo` | - | اطلاعات روز |

#### Outputs

| Event | Type | Description |
|-------|------|-------------|
| `closed` | `EventEmitter<void>` | رویداد بستن مودال |

---

## Services

### JalaliDateService

سرویس مدیریت و تبدیل تاریخ

#### Methods

##### gregorianToJalali
تبدیل تاریخ میلادی به جلالی

```typescript
gregorianToJalali(gregorianDate: Date): JalaliDate
```

**Parameters:**
- `gregorianDate`: تاریخ میلادی

**Returns:** `JalaliDate` - تاریخ جلالی

**Example:**
```typescript
const jalaliDate = this.jalaliDateService.gregorianToJalali(new Date());
console.log(jalaliDate.formatted); // "1404/11/29"
```

---

##### jalaliToGregorian
تبدیل تاریخ جلالی به میلادی

```typescript
jalaliToGregorian(year: number, month: number, day: number): GregorianDate
```

**Parameters:**
- `year`: سال جلالی
- `month`: ماه جلالی (1-12)
- `day`: روز جلالی

**Returns:** `GregorianDate` - تاریخ میلادی

**Example:**
```typescript
const gregorianDate = this.jalaliDateService.jalaliToGregorian(1404, 11, 29);
```

---

##### gregorianToHijri
تبدیل تاریخ میلادی به قمری

```typescript
gregorianToHijri(gregorianDate: Date): HijriDate
```

**Parameters:**
- `gregorianDate`: تاریخ میلادی

**Returns:** `HijriDate` - تاریخ قمری

---

##### getDayInfo
دریافت اطلاعات کامل روز

```typescript
getDayInfo(gregorianDate: Date): DayInfo
```

**Parameters:**
- `gregorianDate`: تاریخ میلادی

**Returns:** `DayInfo` - اطلاعات کامل روز شامل تاریخ در سه تقویم، تعطیلات، رویدادها و...

**Example:**
```typescript
const dayInfo = this.jalaliDateService.getDayInfo(new Date());
console.log(dayInfo.jalali.formatted);
console.log(dayInfo.isHoliday);
console.log(dayInfo.events);
```

---

##### formatDate
فرمت کردن تاریخ

```typescript
formatDate(date: Date, format: 'short' | 'medium' | 'long'): string
```

**Parameters:**
- `date`: تاریخ
- `format`: نوع فرمت

**Returns:** `string` - تاریخ فرمت شده

---

##### today
دریافت تاریخ امروز

```typescript
today(): Date
```

**Returns:** `Date` - تاریخ امروز

---

##### isSameDay
مقایسه دو تاریخ

```typescript
isSameDay(date1: Date, date2: Date): boolean
```

**Parameters:**
- `date1`: تاریخ اول
- `date2`: تاریخ دوم

**Returns:** `boolean` - آیا دو تاریخ یکسان هستند

---

##### addDays
اضافه کردن روز به تاریخ

```typescript
addDays(date: Date, days: number): Date
```

**Parameters:**
- `date`: تاریخ
- `days`: تعداد روز

**Returns:** `Date` - تاریخ جدید

---

##### addMonths
اضافه کردن ماه به تاریخ

```typescript
addMonths(date: Date, months: number): Date
```

---

##### addYears
اضافه کردن سال به تاریخ

```typescript
addYears(date: Date, years: number): Date
```

---

### ThemeService

سرویس مدیریت تم‌ها

#### Methods

##### getThemes
دریافت لیست تم‌ها

```typescript
getThemes(): ThemeConfig[]
```

**Returns:** `ThemeConfig[]` - آرایه تم‌ها

---

##### getCurrentTheme
دریافت تم فعلی

```typescript
getCurrentTheme(): ThemeConfig
```

**Returns:** `ThemeConfig` - تم فعلی

---

##### setTheme
تنظیم تم

```typescript
setTheme(theme: ThemeConfig): void
```

**Parameters:**
- `theme`: تم مورد نظر

---

##### toggleDarkMode
تغییر به حالت تاریک/روشن

```typescript
toggleDarkMode(): void
```

---

##### setPalette
تنظیم پالت رنگی

```typescript
setPalette(palette: ColorPalette): void
```

**Parameters:**
- `palette`: پالت رنگی

---

##### setPrimaryColor
تنظیم رنگ اصلی

```typescript
setPrimaryColor(color: string): void
```

**Parameters:**
- `color`: کد رنگ (مثلاً `#3b82f6`)

---

##### resetTheme
بازنشانی تم به حالت پیشفرض

```typescript
resetTheme(): void
```

---

### HolidaysService

سرویس مدیریت تعطیلات

#### Methods

##### getDayInfo
دریافت اطلاعات روز

```typescript
getDayInfo(date: Date): DayInfo
```

---

##### isOfficialHoliday
بررسی تعطیل رسمی

```typescript
isOfficialHoliday(date: Date): boolean
```

---

##### isNonOfficialHoliday
بررسی تعطیل غیررسمی

```typescript
isNonOfficialHoliday(date: Date): boolean
```

---

##### getHolidayInfo
دریافت اطلاعات تعطیل

```typescript
getHolidayInfo(date: Date): {
  isHoliday: boolean;
  holidayType: 'official' | 'non-official' | null;
  events: string[];
}
```

---

## Models

### JalaliDate

```typescript
interface JalaliDate {
  year: number;
  month: number;
  day: number;
  monthName: string;
  dayName: string;
  formatted: string;
}
```

---

### GregorianDate

```typescript
interface GregorianDate {
  year: number;
  month: number;
  day: number;
  monthName: string;
  dayName: string;
  formatted: string;
}
```

---

### HijriDate

```typescript
interface HijriDate {
  year: number;
  month: number;
  day: number;
  monthName: string;
  dayName: string;
  formatted: string;
}
```

---

### DayInfo

```typescript
interface DayInfo {
  jalali: JalaliDate;
  gregorian: GregorianDate;
  hijri: HijriDate;
  isHoliday: boolean;
  holidayType: 'official' | 'non-official' | null;
  events: string[];
  season: string;
  weekNumber: number;
}
```

---

### DateRange

```typescript
interface DateRange {
  start: Date | null;
  end: Date | null;
}
```

---

### ThemeConfig

```typescript
interface ThemeConfig {
  name: string;
  displayName: string;
  isDark: boolean;
  colors: ColorPalette;
  typography: Typography;
  spacing: Spacing;
  shadows: Shadows;
  animations: Animations;
}
```

---

### ColorPalette

```typescript
interface ColorPalette {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  text: string;
  gradient: string;
  shadow: string;
  border: string;
}
```

---

## Type Aliases

### CalendarType

```typescript
type CalendarType = 'jalali' | 'gregorian' | 'hijri';
```

---

### SelectionMode

```typescript
type SelectionMode = 'single' | 'range' | 'multiple';
```

---

### DatePickerValue

```typescript
type DatePickerValue = Date | DateRange | Date[] | null;
```

---

## Constants

### Available Themes

```typescript
const THEMES = [
  'minimal', 'dark', 'light', 'scifi', 'glassmorphism',
  'hud', 'win95', 'neon', 'aurora', 'ocean',
  'forest', 'sunset', 'rose', 'terminal', 'pastel',
  'midnight', 'desert', 'mono', 'paper', 'luxury',
  'modern', 'gradient'
];
```

---

## Best Practices

### 1. استفاده از OnPush Change Detection

```typescript
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush
})
```

### 2. Unsubscribe از Observable ها

```typescript
private readonly destroyRef = inject(DestroyRef);

ngOnInit() {
  this.service.data$
    .pipe(takeUntilDestroyed(this.destroyRef))
    .subscribe(data => {
      // ...
    });
}
```

### 3. استفاده از Reactive Forms

```typescript
<jalali-date-picker formControlName="birthDate"></jalali-date-picker>
```

### 4. مدیریت خطاها

```typescript
try {
  const jalaliDate = this.jalaliDateService.gregorianToJalali(date);
} catch (error) {
  console.error('Error converting date:', error);
}
```

---

## Migration Guide

### از نسخه 0.x به 1.0

1. تغییر نام پکیج:
```bash
npm uninstall old-package-name
npm install jalali-date-picker
```

2. به‌روزرسانی import ها:
```typescript
// قبل
import { JalaliDatePicker } from 'old-package';

// بعد
import { JalaliDatePickerComponent } from 'jalali-date-picker';
```

3. استفاده از standalone components:
```typescript
// قبل
imports: [JalaliDatePickerModule]

// بعد
imports: [JalaliDatePickerComponent]
```

---

## Support

برای سوالات و مشکلات:
- GitHub Issues: [https://github.com/username/date-ng-jalali/issues](https://github.com/username/date-ng-jalali/issues)
- Email: [email@example.com](mailto:email@example.com)

---

**آخرین به‌روزرسانی:** 2026-02-18
