# 💡 مثال‌های کاربردی

مجموعه‌ای از مثال‌های عملی برای استفاده از کتابخانه تقویم جلالی

---

## 📑 فهرست

- [مثال‌های پایه](#مثال‌های-پایه)
- [کار با فرم‌ها](#کار-با-فرم‌ها)
- [انتخاب بازه تاریخ](#انتخاب-بازه-تاریخ)
- [سفارشی‌سازی تم](#سفارشی‌سازی-تم)
- [کار با تعطیلات](#کار-با-تعطیلات)
- [مثال‌های پیشرفته](#مثال‌های-پیشرفته)

---

## مثال‌های پایه

### 1. ساده‌ترین استفاده

```typescript
import { Component } from '@angular/core';
import { JalaliDatePickerComponent } from 'jalali-date-picker';

@Component({
  selector: 'app-simple-example',
  standalone: true,
  imports: [JalaliDatePickerComponent],
  template: `
    <jalali-date-picker
      [selectedDate]="selectedDate"
      (dateSelect)="onDateSelect($event)"
    ></jalali-date-picker>
    
    <p>تاریخ انتخاب شده: {{ selectedDate | date:'yyyy/MM/dd' }}</p>
  `
})
export class SimpleExampleComponent {
  selectedDate = new Date();
  
  onDateSelect(date: Date) {
    this.selectedDate = date;
    console.log('Selected:', date);
  }
}
```

---

### 2. با محدودیت تاریخ

```typescript
@Component({
  template: `
    <jalali-date-picker
      [selectedDate]="selectedDate"
      [minDate]="minDate"
      [maxDate]="maxDate"
      (dateSelect)="onDateSelect($event)"
    ></jalali-date-picker>
  `
})
export class DateRangeExampleComponent {
  selectedDate = new Date();
  minDate = new Date(2020, 0, 1); // 1 ژانویه 2020
  maxDate = new Date(2030, 11, 31); // 31 دسامبر 2030
  
  onDateSelect(date: Date) {
    this.selectedDate = date;
  }
}
```

---

### 3. تقویم قمری

```typescript
@Component({
  template: `
    <jalali-date-picker
      [selectedDate]="selectedDate"
      [calendarType]="'hijri'"
      (dateSelect)="onDateSelect($event)"
    ></jalali-date-picker>
  `
})
export class HijriExampleComponent {
  selectedDate = new Date();
  
  onDateSelect(date: Date) {
    console.log('Hijri date selected:', date);
  }
}
```

---

## کار با فرم‌ها

### 1. Reactive Forms

```typescript
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { JalaliDatePickerComponent } from 'jalali-date-picker';

@Component({
  selector: 'app-reactive-form',
  standalone: true,
  imports: [ReactiveFormsModule, JalaliDatePickerComponent],
  template: `
    <form [formGroup]="userForm" (ngSubmit)="onSubmit()">
      <div class="form-group">
        <label>نام:</label>
        <input type="text" formControlName="name" />
      </div>
      
      <div class="form-group">
        <label>تاریخ تولد:</label>
        <jalali-date-picker
          formControlName="birthDate"
          [maxDate]="today"
        ></jalali-date-picker>
        <div *ngIf="userForm.get('birthDate')?.errors?.['required']">
          تاریخ تولد الزامی است
        </div>
      </div>
      
      <button type="submit" [disabled]="!userForm.valid">
        ثبت
      </button>
    </form>
  `
})
export class ReactiveFormComponent {
  today = new Date();
  
  userForm: FormGroup;
  
  constructor(private fb: FormBuilder) {
    this.userForm = this.fb.group({
      name: ['', Validators.required],
      birthDate: [null, Validators.required]
    });
  }
  
  onSubmit() {
    if (this.userForm.valid) {
      console.log('Form data:', this.userForm.value);
    }
  }
}
```

---

### 2. Template-Driven Forms

```typescript
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { JalaliDatePickerComponent } from 'jalali-date-picker';

@Component({
  selector: 'app-template-form',
  standalone: true,
  imports: [FormsModule, JalaliDatePickerComponent],
  template: `
    <form #userForm="ngForm" (ngSubmit)="onSubmit(userForm)">
      <div class="form-group">
        <label>نام:</label>
        <input
          type="text"
          name="name"
          [(ngModel)]="user.name"
          required
        />
      </div>
      
      <div class="form-group">
        <label>تاریخ تولد:</label>
        <jalali-date-picker
          name="birthDate"
          [(ngModel)]="user.birthDate"
          [maxDate]="today"
          required
        ></jalali-date-picker>
      </div>
      
      <button type="submit" [disabled]="!userForm.valid">
        ثبت
      </button>
    </form>
  `
})
export class TemplateFormComponent {
  today = new Date();
  
  user = {
    name: '',
    birthDate: null
  };
  
  onSubmit(form: any) {
    if (form.valid) {
      console.log('User data:', this.user);
    }
  }
}
```

---

## انتخاب بازه تاریخ

### 1. انتخاب بازه ساده

```typescript
import { Component } from '@angular/core';
import { JalaliDatePickerComponent, DateRange } from 'jalali-date-picker';

@Component({
  selector: 'app-range-picker',
  standalone: true,
  imports: [JalaliDatePickerComponent],
  template: `
    <jalali-date-picker
      [selectionMode]="'range'"
      [selectedRange]="selectedRange"
      (rangeSelect)="onRangeSelect($event)"
    ></jalali-date-picker>
    
    <div *ngIf="selectedRange?.start && selectedRange?.end">
      <p>از: {{ selectedRange.start | date:'yyyy/MM/dd' }}</p>
      <p>تا: {{ selectedRange.end | date:'yyyy/MM/dd' }}</p>
      <p>تعداد روز: {{ calculateDays() }}</p>
    </div>
  `
})
export class RangePickerComponent {
  selectedRange: DateRange = { start: null, end: null };
  
  onRangeSelect(range: DateRange) {
    this.selectedRange = range;
    console.log('Range selected:', range);
  }
  
  calculateDays(): number {
    if (!this.selectedRange.start || !this.selectedRange.end) return 0;
    const diff = this.selectedRange.end.getTime() - this.selectedRange.start.getTime();
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  }
}
```

---

### 2. رزرو هتل

```typescript
@Component({
  template: `
    <div class="hotel-booking">
      <h2>رزرو هتل</h2>
      
      <jalali-date-picker
        [selectionMode]="'range'"
        [selectedRange]="bookingRange"
        [minDate]="today"
        (rangeSelect)="onRangeSelect($event)"
      ></jalali-date-picker>
      
      <div class="booking-summary" *ngIf="bookingRange?.start && bookingRange?.end">
        <h3>خلاصه رزرو</h3>
        <p>ورود: {{ bookingRange.start | date:'fullDate' }}</p>
        <p>خروج: {{ bookingRange.end | date:'fullDate' }}</p>
        <p>تعداد شب: {{ nights }}</p>
        <p>قیمت کل: {{ totalPrice | currency:'IRR' }}</p>
        
        <button (click)="confirmBooking()">تایید رزرو</button>
      </div>
    </div>
  `
})
export class HotelBookingComponent {
  today = new Date();
  bookingRange: DateRange = { start: null, end: null };
  pricePerNight = 1000000;
  
  get nights(): number {
    if (!this.bookingRange.start || !this.bookingRange.end) return 0;
    const diff = this.bookingRange.end.getTime() - this.bookingRange.start.getTime();
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  }
  
  get totalPrice(): number {
    return this.nights * this.pricePerNight;
  }
  
  onRangeSelect(range: DateRange) {
    this.bookingRange = range;
  }
  
  confirmBooking() {
    console.log('Booking confirmed:', {
      checkIn: this.bookingRange.start,
      checkOut: this.bookingRange.end,
      nights: this.nights,
      totalPrice: this.totalPrice
    });
  }
}
```

---

## سفارشی‌سازی تم

### 1. تغییر تم

```typescript
import { Component, OnInit } from '@angular/core';
import { JalaliDatePickerComponent, ThemeService } from 'jalali-date-picker';

@Component({
  selector: 'app-theme-example',
  standalone: true,
  imports: [JalaliDatePickerComponent],
  template: `
    <div class="theme-selector">
      <button
        *ngFor="let theme of themes"
        (click)="selectTheme(theme.name)"
        [class.active]="currentTheme === theme.name"
      >
        {{ theme.displayName }}
      </button>
    </div>
    
    <jalali-date-picker
      [selectedDate]="selectedDate"
      (dateSelect)="onDateSelect($event)"
    ></jalali-date-picker>
  `
})
export class ThemeExampleComponent implements OnInit {
  selectedDate = new Date();
  themes: any[] = [];
  currentTheme = 'minimal';
  
  constructor(private themeService: ThemeService) {}
  
  ngOnInit() {
    this.themes = this.themeService.getThemes();
    this.currentTheme = this.themeService.getCurrentTheme().name;
  }
  
  selectTheme(themeName: string) {
    const theme = this.themes.find(t => t.name === themeName);
    if (theme) {
      this.themeService.setTheme(theme);
      this.currentTheme = themeName;
    }
  }
  
  onDateSelect(date: Date) {
    this.selectedDate = date;
  }
}
```

---

### 2. تم سفارشی

```typescript
import { Component } from '@angular/core';
import { ThemeService, ThemeConfig } from 'jalali-date-picker';

@Component({
  template: `
    <button (click)="applyCustomTheme()">اعمال تم سفارشی</button>
    <jalali-date-picker [selectedDate]="selectedDate"></jalali-date-picker>
  `
})
export class CustomThemeComponent {
  selectedDate = new Date();
  
  constructor(private themeService: ThemeService) {}
  
  applyCustomTheme() {
    const customTheme: ThemeConfig = {
      name: 'my-custom-theme',
      displayName: 'تم سفارشی من',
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
      typography: {
        fontFamily: 'Vazirmatn, sans-serif',
        fontSize: '16px',
        fontWeight: 400,
        lineHeight: '1.5',
        letterSpacing: '0.5px'
      },
      spacing: {
        xs: '4px',
        sm: '8px',
        md: '16px',
        lg: '24px',
        xl: '32px'
      },
      shadows: {
        sm: '0 1px 2px rgba(0, 0, 0, 0.05)',
        md: '0 4px 6px rgba(0, 0, 0, 0.1)',
        lg: '0 10px 15px rgba(0, 0, 0, 0.1)',
        xl: '0 20px 25px rgba(0, 0, 0, 0.1)'
      },
      animations: {
        duration: {
          fast: '0.15s',
          normal: '0.25s',
          slow: '0.35s'
        },
        easing: {
          easeIn: 'ease-in',
          easeOut: 'ease-out',
          easeInOut: 'ease-in-out'
        }
      }
    };
    
    this.themeService.setTheme(customTheme);
  }
}
```

---

## کار با تعطیلات

### 1. نمایش تعطیلات

```typescript
import { Component } from '@angular/core';
import { JalaliDateService, HolidaysService } from 'jalali-date-picker';

@Component({
  template: `
    <jalali-date-picker
      [selectedDate]="selectedDate"
      (dateSelect)="onDateSelect($event)"
    ></jalali-date-picker>
    
    <div *ngIf="selectedDayInfo" class="day-info">
      <h3>اطلاعات روز</h3>
      <p>تاریخ جلالی: {{ selectedDayInfo.jalali.formatted }}</p>
      <p>تاریخ میلادی: {{ selectedDayInfo.gregorian.formatted }}</p>
      <p>تاریخ قمری: {{ selectedDayInfo.hijri.formatted }}</p>
      
      <div *ngIf="selectedDayInfo.isHoliday">
        <p class="holiday">
          {{ selectedDayInfo.holidayType === 'official' ? 'تعطیل رسمی' : 'تعطیل غیررسمی' }}
        </p>
      </div>
      
      <div *ngIf="selectedDayInfo.events.length > 0">
        <h4>رویدادها:</h4>
        <ul>
          <li *ngFor="let event of selectedDayInfo.events">{{ event }}</li>
        </ul>
      </div>
    </div>
  `
})
export class HolidayExampleComponent {
  selectedDate = new Date();
  selectedDayInfo: any;
  
  constructor(
    private jalaliDateService: JalaliDateService,
    private holidaysService: HolidaysService
  ) {}
  
  onDateSelect(date: Date) {
    this.selectedDate = date;
    this.selectedDayInfo = this.jalaliDateService.getDayInfo(date);
  }
}
```

---

## مثال‌های پیشرفته

### 1. تقویم با چند انتخاب

```typescript
@Component({
  template: `
    <jalali-date-picker
      [selectionMode]="'multiple'"
      [selectedDates]="selectedDates"
      (multipleSelect)="onMultipleSelect($event)"
    ></jalali-date-picker>
    
    <div class="selected-dates">
      <h3>تاریخ‌های انتخاب شده ({{ selectedDates.length }})</h3>
      <ul>
        <li *ngFor="let date of selectedDates">
          {{ date | date:'yyyy/MM/dd' }}
          <button (click)="removeDate(date)">حذف</button>
        </li>
      </ul>
      <button (click)="clearAll()">پاک کردن همه</button>
    </div>
  `
})
export class MultipleSelectionComponent {
  selectedDates: Date[] = [];
  
  onMultipleSelect(dates: Date[]) {
    this.selectedDates = dates;
  }
  
  removeDate(date: Date) {
    this.selectedDates = this.selectedDates.filter(d => d !== date);
  }
  
  clearAll() {
    this.selectedDates = [];
  }
}
```

---

### 2. مقایسه تاریخ‌ها

```typescript
@Component({
  template: `
    <div class="date-comparison">
      <div class="date-picker-group">
        <label>تاریخ اول:</label>
        <jalali-date-picker
          [selectedDate]="date1"
          (dateSelect)="date1 = $event; compare()"
        ></jalali-date-picker>
      </div>
      
      <div class="date-picker-group">
        <label>تاریخ دوم:</label>
        <jalali-date-picker
          [selectedDate]="date2"
          (dateSelect)="date2 = $event; compare()"
        ></jalali-date-picker>
      </div>
      
      <div class="comparison-result" *ngIf="comparisonResult">
        <h3>نتیجه مقایسه:</h3>
        <p>{{ comparisonResult }}</p>
        <p>اختلاف: {{ daysDifference }} روز</p>
      </div>
    </div>
  `
})
export class DateComparisonComponent {
  date1 = new Date();
  date2 = new Date();
  comparisonResult = '';
  daysDifference = 0;
  
  compare() {
    const diff = this.date2.getTime() - this.date1.getTime();
    this.daysDifference = Math.abs(Math.ceil(diff / (1000 * 60 * 60 * 24)));
    
    if (diff > 0) {
      this.comparisonResult = 'تاریخ دوم بعد از تاریخ اول است';
    } else if (diff < 0) {
      this.comparisonResult = 'تاریخ دوم قبل از تاریخ اول است';
    } else {
      this.comparisonResult = 'دو تاریخ یکسان هستند';
    }
  }
}
```

---

### 3. تبدیل بین تقویم‌ها

```typescript
import { Component } from '@angular/core';
import { JalaliDateService } from 'jalali-date-picker';

@Component({
  template: `
    <jalali-date-picker
      [selectedDate]="selectedDate"
      (dateSelect)="onDateSelect($event)"
    ></jalali-date-picker>
    
    <div class="calendar-conversions">
      <div class="conversion-card">
        <h3>تقویم جلالی</h3>
        <p>{{ jalaliDate?.formatted }}</p>
        <p>{{ jalaliDate?.dayName }}</p>
      </div>
      
      <div class="conversion-card">
        <h3>تقویم میلادی</h3>
        <p>{{ gregorianDate?.formatted }}</p>
        <p>{{ gregorianDate?.dayName }}</p>
      </div>
      
      <div class="conversion-card">
        <h3>تقویم قمری</h3>
        <p>{{ hijriDate?.formatted }}</p>
        <p>{{ hijriDate?.dayName }}</p>
      </div>
    </div>
  `
})
export class CalendarConversionComponent {
  selectedDate = new Date();
  jalaliDate: any;
  gregorianDate: any;
  hijriDate: any;
  
  constructor(private jalaliDateService: JalaliDateService) {
    this.updateConversions();
  }
  
  onDateSelect(date: Date) {
    this.selectedDate = date;
    this.updateConversions();
  }
  
  updateConversions() {
    this.jalaliDate = this.jalaliDateService.gregorianToJalali(this.selectedDate);
    this.gregorianDate = {
      formatted: this.selectedDate.toLocaleDateString('en-US'),
      dayName: this.selectedDate.toLocaleDateString('en-US', { weekday: 'long' })
    };
    this.hijriDate = this.jalaliDateService.gregorianToHijri(this.selectedDate);
  }
}
```

---

## نکات و ترفندها

### 1. بهینه‌سازی عملکرد

```typescript
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class OptimizedComponent {
  // استفاده از OnPush برای بهینه‌سازی
}
```

### 2. مدیریت خطاها

```typescript
onDateSelect(date: Date) {
  try {
    const jalaliDate = this.jalaliDateService.gregorianToJalali(date);
    console.log(jalaliDate);
  } catch (error) {
    console.error('Error converting date:', error);
    // نمایش پیام خطا به کاربر
  }
}
```

### 3. استفاده از Async Pipe

```typescript
@Component({
  template: `
    <jalali-date-picker
      [selectedDate]="selectedDate$ | async"
      (dateSelect)="onDateSelect($event)"
    ></jalali-date-picker>
  `
})
export class AsyncPipeComponent {
  selectedDate$ = new BehaviorSubject<Date>(new Date());
  
  onDateSelect(date: Date) {
    this.selectedDate$.next(date);
  }
}
```

---

**نکته:** برای مثال‌های بیشتر، به [مستندات API](./API.md) مراجعه کنید.
