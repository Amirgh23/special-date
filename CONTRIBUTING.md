# 🤝 راهنمای مشارکت

از اینکه می‌خواهید در پروژه تقویم جلالی انگولار مشارکت کنید، بسیار خوشحالیم! این راهنما به شما کمک می‌کند تا به بهترین شکل ممکن مشارکت کنید.

## 📋 فهرست مطالب

- [کد رفتار](#کد-رفتار)
- [چگونه می‌توانم مشارکت کنم؟](#چگونه-می‌توانم-مشارکت-کنم)
- [راهنمای توسعه](#راهنمای-توسعه)
- [استانداردهای کد](#استانداردهای-کد)
- [فرآیند Pull Request](#فرآیند-pull-request)
- [گزارش باگ](#گزارش-باگ)
- [پیشنهاد قابلیت جدید](#پیشنهاد-قابلیت-جدید)

---

## 📜 کد رفتار

این پروژه و همه مشارکت‌کنندگان آن تحت [کد رفتار](CODE_OF_CONDUCT.md) قرار دارند. با مشارکت در این پروژه، انتظار می‌رود که این کد رفتار را رعایت کنید.

---

## 🎯 چگونه می‌توانم مشارکت کنم؟

### 1. گزارش باگ
اگر باگی پیدا کردید، لطفاً یک Issue جدید باز کنید و موارد زیر را شامل شود:
- توضیح واضح از مشکل
- مراحل بازتولید باگ
- رفتار مورد انتظار
- رفتار واقعی
- اسکرین‌شات (در صورت امکان)
- اطلاعات محیط (نسخه Angular، مرورگر، سیستم‌عامل)

### 2. پیشنهاد قابلیت جدید
برای پیشنهاد قابلیت جدید:
- ابتدا یک Issue باز کنید
- توضیح دهید چرا این قابلیت مفید است
- مثال‌هایی از استفاده ارائه دهید
- منتظر بازخورد تیم باشید

### 3. بهبود مستندات
مستندات همیشه می‌تواند بهتر شود! می‌توانید:
- اشتباهات تایپی را اصلاح کنید
- توضیحات بهتری اضافه کنید
- مثال‌های بیشتری بنویسید
- ترجمه به زبان‌های دیگر

### 4. نوشتن کد
برای نوشتن کد:
- ابتدا یک Issue باز کنید یا روی یک Issue موجود کار کنید
- Fork کنید و یک branch جدید بسازید
- کد خود را بنویسید
- تست‌های لازم را اضافه کنید
- یک Pull Request باز کنید

---

## 🛠️ راهنمای توسعه

### پیش‌نیازها

- Node.js (نسخه 18 یا بالاتر)
- npm (نسخه 9 یا بالاتر)
- Angular CLI (نسخه 21 یا بالاتر)

### نصب

```bash
# Clone کردن repository
git clone https://github.com/your-username/jalali-date-picker.git
cd jalali-date-picker

# نصب dependencies
npm install
```

### اجرای پروژه

```bash
# اجرای demo application
npm start

# یا
ng serve demo
```

### ساخت کتابخانه

```bash
# ساخت کتابخانه
ng build jalali-date-picker

# ساخت demo
ng build demo
```

### اجرای تست‌ها

```bash
# اجرای تست‌های واحد
npm test

# اجرای تست‌ها با coverage
npm run test:coverage
```

---

## 📝 استانداردهای کد

### TypeScript

- از TypeScript strict mode استفاده کنید
- همه متغیرها و توابع باید type داشته باشند
- از any استفاده نکنید (مگر در موارد خاص)
- از interface برای تعریف ساختار داده استفاده کنید

```typescript
// ✅ خوب
interface User {
  name: string;
  age: number;
}

function greet(user: User): string {
  return `Hello, ${user.name}!`;
}

// ❌ بد
function greet(user: any) {
  return `Hello, ${user.name}!`;
}
```

### Angular

- از standalone components استفاده کنید
- از OnPush change detection استفاده کنید
- از RxJS برای مدیریت state استفاده کنید
- از takeUntilDestroyed برای unsubscribe استفاده کنید

```typescript
// ✅ خوب
@Component({
  selector: 'app-example',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ExampleComponent {
  private readonly destroyRef = inject(DestroyRef);
  
  ngOnInit() {
    this.service.data$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(data => {
        // ...
      });
  }
}
```

### SCSS

- از BEM naming convention استفاده کنید
- از CSS variables برای رنگ‌ها استفاده کنید
- از nested selectors به اندازه استفاده کنید

```scss
// ✅ خوب
.calendar {
  &__header {
    background: var(--primary-color);
  }
  
  &__day {
    &--selected {
      background: var(--accent-color);
    }
  }
}
```

### نام‌گذاری

- از camelCase برای متغیرها و توابع استفاده کنید
- از PascalCase برای کلاس‌ها و interface‌ها استفاده کنید
- از kebab-case برای فایل‌ها استفاده کنید
- نام‌های توصیفی و معنادار انتخاب کنید

```typescript
// ✅ خوب
const selectedDate: Date;
function calculateDaysInMonth(): number;
class JalaliDateService {}
interface ThemeConfig {}

// ❌ بد
const d: Date;
function calc(): number;
class jds {}
interface tc {}
```

---

## 🔄 فرآیند Pull Request

### 1. Fork و Clone

```bash
# Fork کردن repository در GitHub
# سپس clone کردن fork خود
git clone https://github.com/your-username/jalali-date-picker.git
cd jalali-date-picker
```

### 2. ایجاد Branch

```bash
# ایجاد branch جدید
git checkout -b feature/amazing-feature

# یا برای رفع باگ
git checkout -b fix/bug-description
```

### 3. نوشتن کد

- کد خود را بنویسید
- تست‌های لازم را اضافه کنید
- مطمئن شوید همه تست‌ها pass می‌شوند
- مستندات را به‌روز کنید

### 4. Commit

```bash
# اضافه کردن تغییرات
git add .

# commit با پیام معنادار
git commit -m "feat: add amazing feature"
```

#### قالب پیام Commit

از [Conventional Commits](https://www.conventionalcommits.org/) استفاده کنید:

```
<type>(<scope>): <subject>

<body>

<footer>
```

انواع type:
- `feat`: قابلیت جدید
- `fix`: رفع باگ
- `docs`: تغییرات مستندات
- `style`: تغییرات فرمت کد (بدون تغییر منطق)
- `refactor`: بازنویسی کد
- `test`: اضافه کردن تست
- `chore`: تغییرات build یا ابزارها

مثال:
```
feat(calendar): add hijri calendar support

- Add hijri date conversion
- Add hijri month names
- Update calendar component

Closes #123
```

### 5. Push و Pull Request

```bash
# push کردن به fork خود
git push origin feature/amazing-feature
```

سپس در GitHub یک Pull Request باز کنید.

### 6. بررسی و Merge

- منتظر بررسی تیم باشید
- به نظرات پاسخ دهید
- تغییرات درخواستی را اعمال کنید
- پس از تایید، PR شما merge می‌شود

---

## 🐛 گزارش باگ

برای گزارش باگ، یک Issue جدید با template زیر باز کنید:

```markdown
## توضیح باگ
توضیح واضح و مختصر از باگ

## مراحل بازتولید
1. برو به '...'
2. کلیک کن روی '...'
3. اسکرول کن به '...'
4. خطا را ببین

## رفتار مورد انتظار
توضیح دهید چه اتفاقی باید بیفتد

## رفتار واقعی
توضیح دهید چه اتفاقی افتاد

## اسکرین‌شات
در صورت امکان، اسکرین‌شات اضافه کنید

## محیط
- نسخه Angular: [e.g. 21.0.0]
- نسخه کتابخانه: [e.g. 1.0.0]
- مرورگر: [e.g. Chrome 120]
- سیستم‌عامل: [e.g. Windows 11]

## اطلاعات اضافی
هر اطلاعات دیگری که فکر می‌کنید مفید است
```

---

## 💡 پیشنهاد قابلیت جدید

برای پیشنهاد قابلیت جدید، یک Issue جدید با template زیر باز کنید:

```markdown
## توضیح قابلیت
توضیح واضح و مختصر از قابلیت پیشنهادی

## انگیزه
چرا این قابلیت مفید است؟ چه مشکلی را حل می‌کند؟

## راه‌حل پیشنهادی
توضیح دهید چگونه این قابلیت باید کار کند

## جایگزین‌ها
آیا راه‌حل‌های دیگری را در نظر گرفته‌اید؟

## مثال استفاده
مثال‌هایی از نحوه استفاده از این قابلیت

## اطلاعات اضافی
هر اطلاعات دیگری که فکر می‌کنید مفید است
```

---

## 📞 تماس

اگر سوالی دارید، می‌توانید:
- یک Issue باز کنید
- به ما ایمیل بزنید: [email@example.com](mailto:email@example.com)
- در Discussions شرکت کنید

---

## 🙏 تشکر

از اینکه وقت خود را برای مشارکت در این پروژه اختصاص می‌دهید، متشکریم! 🎉
