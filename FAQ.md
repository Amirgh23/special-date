# ❓ سوالات متداول (FAQ)

پاسخ به سوالات رایج درباره کتابخانه تقویم جلالی انگولار

---

## 📑 فهرست

- [نصب و راه‌اندازی](#نصب-و-راه‌اندازی)
- [استفاده پایه](#استفاده-پایه)
- [تم‌ها و ظاهر](#تم‌ها-و-ظاهر)
- [تقویم‌ها](#تقویم‌ها)
- [فرم‌ها](#فرم‌ها)
- [مشکلات رایج](#مشکلات-رایج)
- [عملکرد](#عملکرد)

---

## نصب و راه‌اندازی

### چگونه کتابخانه را نصب کنم؟

```bash
npm install jalali-date-picker
```

یا با yarn:

```bash
yarn add jalali-date-picker
```

---

### چه نسخه‌ای از Angular نیاز است?

کتابخانه با Angular 21 و بالاتر سازگار است.

---

### آیا نیاز به نصب پکیج اضافی دارم؟

خیر، تمام وابستگی‌های لازم به صورت خودکار نصب می‌شوند.

---

## استفاده پایه

### چگونه کامپوننت را import کنم؟

```typescript
import { JalaliDatePickerComponent } from 'jalali-date-picker';

@Component({
  standalone: true,
  imports: [JalaliDatePickerComponent]
})
```

---

### چگونه تاریخ انتخاب شده را دریافت کنم؟

```typescript
<jalali-date-picker
  [selectedDate]="myDate"
  (dateSelect)="onDateSelect($event)"
></jalali-date-picker>

onDateSelect(date: Date) {
  console.log('Selected date:', date);
}
```

---

### چگونه تاریخ پیشفرض را تنظیم کنم؟

```typescript
selectedDate = new Date(2024, 0, 1); // 1 ژانویه 2024

<jalali-date-picker [selectedDate]="selectedDate"></jalali-date-picker>
```

---

## تم‌ها و ظاهر

### چند تم در دسترس است؟

بیش از 20 تم شامل:
- Minimal, Dark, Light
- Sci-Fi, Glassmorphism, HUD
- Neon, Aurora, Ocean
- Forest, Sunset, Rose
- Terminal, Pastel, Midnight
- Desert, Monochrome, Paper
- Luxury, Modern, Gradient
- و Windows 95!

---

### چگونه تم را تغییر دهم؟

```typescript
constructor(private themeService: ThemeService) {
  const scifiTheme = this.themeService.getThemes().find(t => t.name === 'scifi');
  this.themeService.setTheme(scifiTheme);
}
```

---

### آیا می‌توانم تم سفارشی بسازم؟

بله! می‌توانید تم سفارشی خود را ایجاد کنید:

```typescript
const customTheme: ThemeConfig = {
  name: 'my-theme',
  displayName: 'تم من',
  isDark: false,
  colors: {
    primary: '#ff6b6b',
    secondary: '#4ecdc4',
    // ...
  },
  // ...
};

this.themeService.setTheme(customTheme);
```

---

### چگونه رنگ‌ها را تغییر دهم؟

```typescript
this.themeService.setPrimaryColor('#ff6b6b');
this.themeService.setSecondaryColor('#4ecdc4');
this.themeService.setAccentColor('#ffe66d');
```

---

### آیا تنظیمات تم ذخیره می‌شود؟

بله، تنظیمات تم به صورت خودکار در localStorage ذخیره می‌شود.

---

## تقویم‌ها

### چه تقویم‌هایی پشتیبانی می‌شود؟

- تقویم جلالی (شمسی)
- تقویم میلادی (گرگوریان)
- تقویم قمری (هجری)

---

### چگونه بین تقویم‌ها تغییر دهم؟

```typescript
<jalali-date-picker [calendarType]="'hijri'"></jalali-date-picker>
```

یا:

```typescript
<jalali-calendar-switch
  [calendarType]="calendarType"
  (calendarChange)="onCalendarChange($event)"
></jalali-calendar-switch>
```

---

### چگونه تاریخ را بین تقویم‌ها تبدیل کنم؟

```typescript
// میلادی به جلالی
const jalaliDate = this.jalaliDateService.gregorianToJalali(new Date());

// جلالی به میلادی
const gregorianDate = this.jalaliDateService.jalaliToGregorian(1404, 11, 29);

// میلادی به قمری
const hijriDate = this.jalaliDateService.gregorianToHijri(new Date());
```

---

### آیا تعطیلات نمایش داده می‌شود؟

بله، تعطیلات رسمی و غیررسمی ایران به صورت خودکار نمایش داده می‌شوند.

---

## فرم‌ها

### چگونه با Reactive Forms استفاده کنم؟

```typescript
this.form = this.fb.group({
  birthDate: [null, Validators.required]
});

<jalali-date-picker formControlName="birthDate"></jalali-date-picker>
```

---

### چگونه با Template-Driven Forms استفاده کنم؟

```typescript
<jalali-date-picker
  name="birthDate"
  [(ngModel)]="user.birthDate"
  required
></jalali-date-picker>
```

---

### چگونه validation اضافه کنم؟

```typescript
this.form = this.fb.group({
  birthDate: [null, [
    Validators.required,
    this.dateValidator
  ]]
});

dateValidator(control: AbstractControl) {
  const date = control.value;
  if (date && date > new Date()) {
    return { futureDate: true };
  }
  return null;
}
```

---

## مشکلات رایج

### تقویم نمایش داده نمی‌شود

1. مطمئن شوید که کامپوننت را import کرده‌اید
2. بررسی کنید که استایل‌ها لود شده باشند
3. Console را برای خطاها بررسی کنید

---

### تاریخ به درستی تبدیل نمی‌شود

مطمئن شوید که:
- تاریخ ورودی معتبر است
- از سرویس `JalaliDateService` استفاده می‌کنید
- نوع تقویم صحیح است

---

### تم اعمال نمی‌شود

1. مطمئن شوید که فایل‌های SCSS import شده‌اند
2. بررسی کنید که `data-theme` attribute تنظیم شده باشد
3. Cache مرورگر را پاک کنید

---

### انیمیشن‌ها کار نمی‌کنند

1. مطمئن شوید که CSS transitions فعال هستند
2. بررسی کنید که `prefers-reduced-motion` غیرفعال باشد
3. مرورگر را به‌روزرسانی کنید

---

## عملکرد

### آیا کتابخانه سبک است؟

بله، bundle size بهینه شده است:
- Core: ~50KB (minified + gzipped)
- با تمام تم‌ها: ~80KB

---

### چگونه عملکرد را بهبود دهم؟

1. از OnPush Change Detection استفاده کنید:
```typescript
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush
})
```

2. از Lazy Loading استفاده کنید
3. تم‌های غیرضروری را import نکنید

---

### آیا با SSR سازگار است؟

بله، کتابخانه با Angular Universal سازگار است.

---

### آیا با PWA کار می‌کند؟

بله، کاملاً با Progressive Web Apps سازگار است.

---

## سوالات دیگر

### آیا می‌توانم در پروژه تجاری استفاده کنم؟

بله، کتابخانه تحت لایسنس MIT است و می‌توانید در پروژه‌های تجاری استفاده کنید.

---

### چگونه می‌توانم مشارکت کنم؟

لطفاً [راهنمای مشارکت](./CONTRIBUTING.md) را مطالعه کنید.

---

### چگونه باگ گزارش کنم؟

یک Issue در GitHub باز کنید و موارد زیر را شامل شود:
- توضیح مشکل
- مراحل بازتولید
- نسخه Angular و کتابخانه
- اسکرین‌شات (در صورت امکان)

---

### چگونه قابلیت جدید پیشنهاد دهم؟

یک Feature Request در GitHub Issues باز کنید.

---

### آیا مستندات فارسی دارد؟

بله، تمام مستندات به فارسی و انگلیسی موجود است.

---

### چگونه با تیم توسعه تماس بگیرم؟

- GitHub Issues: [https://github.com/username/date-ng-jalali/issues](https://github.com/username/date-ng-jalali/issues)
- Email: [email@example.com](mailto:email@example.com)

---

### آیا آموزش ویدیویی دارد؟

در حال حاضر خیر، اما در آینده نزدیک آموزش‌های ویدیویی منتشر خواهد شد.

---

### چگونه به‌روزرسانی کنم؟

```bash
npm update jalali-date-picker
```

یا:

```bash
yarn upgrade jalali-date-picker
```

---

### آیا با Angular Material سازگار است؟

بله، می‌توانید همزمان با Angular Material استفاده کنید.

---

### آیا با Bootstrap کار می‌کند؟

بله، کاملاً با Bootstrap سازگار است.

---

### آیا Accessibility دارد؟

بله، کتابخانه با استانداردهای WCAG سازگار است و شامل:
- ARIA labels
- Keyboard navigation
- Screen reader support
- High contrast mode

---

### آیا RTL پشتیبانی می‌شود؟

بله، کاملاً از RTL پشتیبانی می‌شود.

---

### آیا با TypeScript کار می‌کند؟

بله، کتابخانه با TypeScript نوشته شده و type definitions کامل دارد.

---

### چگونه تست بنویسم؟

```typescript
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { JalaliDatePickerComponent } from 'jalali-date-picker';

describe('MyComponent', () => {
  let component: MyComponent;
  let fixture: ComponentFixture<MyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JalaliDatePickerComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(MyComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
```

---

## سوال شما پاسخ داده نشد؟

اگر سوال شما در اینجا نیست:
1. [مستندات API](./API.md) را بررسی کنید
2. [مثال‌ها](./EXAMPLES.md) را مطالعه کنید
3. یک Issue در GitHub باز کنید
4. به ما ایمیل بزنید

---

**آخرین به‌روزرسانی:** 2026-02-18
