# 🧪 راهنمای تست

راهنمای کامل برای نوشتن و اجرای تست‌ها در کتابخانه تقویم جلالی

---

## 📑 فهرست

- [نصب ابزارها](#نصب-ابزارها)
- [اجرای تست‌ها](#اجرای-تست‌ها)
- [نوشتن تست](#نوشتن-تست)
- [Coverage](#coverage)
- [بهترین شیوه‌ها](#بهترین-شیوه‌ها)

---

## نصب ابزارها

### پیش‌نیازها

```bash
npm install --save-dev @angular/core @angular/common
npm install --save-dev vitest jsdom
```

---

## اجرای تست‌ها

### تمام تست‌ها

```bash
npm test
```

### تست‌های خاص

```bash
npm test -- jalali-date.service.spec.ts
```

### Watch Mode

```bash
npm test -- --watch
```

### با Coverage

```bash
npm test -- --coverage
```

---

## نوشتن تست

### تست سرویس

```typescript
import { TestBed } from '@angular/core/testing';
import { JalaliDateService } from './jalali-date.service';

describe('JalaliDateService', () => {
  let service: JalaliDateService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [JalaliDateService]
    });
    service = TestBed.inject(JalaliDateService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('gregorianToJalali', () => {
    it('should convert gregorian date to jalali', () => {
      const gregorianDate = new Date(2024, 0, 1); // 1 Jan 2024
      const jalaliDate = service.gregorianToJalali(gregorianDate);
      
      expect(jalaliDate.year).toBe(1402);
      expect(jalaliDate.month).toBe(10);
      expect(jalaliDate.day).toBe(11);
    });

    it('should handle leap years correctly', () => {
      const gregorianDate = new Date(2024, 2, 20); // 20 Mar 2024
      const jalaliDate = service.gregorianToJalali(gregorianDate);
      
      expect(jalaliDate.year).toBe(1403);
      expect(jalaliDate.month).toBe(1);
      expect(jalaliDate.day).toBe(1);
    });

    it('should format date correctly', () => {
      const gregorianDate = new Date(2024, 0, 1);
      const jalaliDate = service.gregorianToJalali(gregorianDate);
      
      expect(jalaliDate.formatted).toMatch(/\d{4}\/\d{1,2}\/\d{1,2}/);
    });
  });

  describe('jalaliToGregorian', () => {
    it('should convert jalali date to gregorian', () => {
      const gregorianDate = service.jalaliToGregorian(1402, 10, 11);
      
      expect(gregorianDate.year).toBe(2024);
      expect(gregorianDate.month).toBe(1);
      expect(gregorianDate.day).toBe(1);
    });

    it('should handle invalid dates', () => {
      expect(() => {
        service.jalaliToGregorian(1402, 13, 1); // Invalid month
      }).toThrow();
    });
  });

  describe('getDayInfo', () => {
    it('should return complete day information', () => {
      const date = new Date(2024, 0, 1);
      const dayInfo = service.getDayInfo(date);
      
      expect(dayInfo.jalali).toBeDefined();
      expect(dayInfo.gregorian).toBeDefined();
      expect(dayInfo.hijri).toBeDefined();
      expect(dayInfo.isHoliday).toBeDefined();
      expect(dayInfo.events).toBeInstanceOf(Array);
    });
  });

  describe('isSameDay', () => {
    it('should return true for same dates', () => {
      const date1 = new Date(2024, 0, 1);
      const date2 = new Date(2024, 0, 1);
      
      expect(service.isSameDay(date1, date2)).toBe(true);
    });

    it('should return false for different dates', () => {
      const date1 = new Date(2024, 0, 1);
      const date2 = new Date(2024, 0, 2);
      
      expect(service.isSameDay(date1, date2)).toBe(false);
    });
  });
});
```

---

### تست کامپوننت

```typescript
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { JalaliDatePickerComponent } from './jalali-date-picker.component';
import { JalaliDateService } from '../../core/services/jalali-date.service';
import { ThemeService } from '../../core/services/theme.service';

describe('JalaliDatePickerComponent', () => {
  let component: JalaliDatePickerComponent;
  let fixture: ComponentFixture<JalaliDatePickerComponent>;
  let jalaliDateService: JalaliDateService;
  let themeService: ThemeService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JalaliDatePickerComponent],
      providers: [JalaliDateService, ThemeService]
    }).compileComponents();

    fixture = TestBed.createComponent(JalaliDatePickerComponent);
    component = fixture.componentInstance;
    jalaliDateService = TestBed.inject(JalaliDateService);
    themeService = TestBed.inject(ThemeService);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize with default date', () => {
    expect(component.selectedDate).toBeDefined();
    expect(component.selectedDate).toBeInstanceOf(Date);
  });

  it('should open calendar on click', () => {
    expect(component.isCalendarVisible).toBe(false);
    
    component.openCalendar();
    
    expect(component.isCalendarVisible).toBe(true);
  });

  it('should emit dateSelect event', () => {
    const testDate = new Date(2024, 0, 1);
    let emittedDate: Date | undefined;
    
    component.dateSelect.subscribe((date: Date) => {
      emittedDate = date;
    });
    
    component.onDateSelect(testDate);
    
    expect(emittedDate).toEqual(testDate);
  });

  it('should format date correctly', () => {
    component.selectedDate = new Date(2024, 0, 1);
    component.calendarType = 'jalali';
    
    const formatted = component.formattedDate;
    
    expect(formatted).toContain('1402');
  });

  it('should handle range selection', () => {
    component.selectionMode = 'range';
    component.selectedRange = { start: null, end: null };
    
    const date1 = new Date(2024, 0, 1);
    const date2 = new Date(2024, 0, 10);
    
    component.onDateSelect(date1);
    expect(component.selectedRange?.start).toEqual(date1);
    
    component.onDateSelect(date2);
    expect(component.selectedRange?.end).toEqual(date2);
  });

  it('should handle multiple selection', () => {
    component.selectionMode = 'multiple';
    component.selectedDates = [];
    
    const date1 = new Date(2024, 0, 1);
    const date2 = new Date(2024, 0, 2);
    
    component.onDateSelect(date1);
    expect(component.selectedDates).toContain(date1);
    
    component.onDateSelect(date2);
    expect(component.selectedDates).toContain(date2);
    expect(component.selectedDates.length).toBe(2);
  });

  it('should respect disabled state', () => {
    component.setDisabledState(true);
    
    expect(component.isDisabled).toBe(true);
    expect(component.isCalendarVisible).toBe(false);
    
    component.toggleCalendar();
    
    expect(component.isCalendarVisible).toBe(false);
  });
});
```

---

### تست با Mock

```typescript
import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';

describe('Component with Dependencies', () => {
  let mockService: jasmine.SpyObj<JalaliDateService>;

  beforeEach(() => {
    mockService = jasmine.createSpyObj('JalaliDateService', [
      'gregorianToJalali',
      'getDayInfo'
    ]);

    TestBed.configureTestingModule({
      providers: [
        { provide: JalaliDateService, useValue: mockService }
      ]
    });
  });

  it('should use mocked service', () => {
    const mockJalaliDate = {
      year: 1402,
      month: 10,
      day: 11,
      monthName: 'دی',
      dayName: 'یکشنبه',
      formatted: '1402/10/11'
    };

    mockService.gregorianToJalali.and.returnValue(mockJalaliDate);

    const result = mockService.gregorianToJalali(new Date());

    expect(result).toEqual(mockJalaliDate);
    expect(mockService.gregorianToJalali).toHaveBeenCalled();
  });
});
```

---

### تست Async

```typescript
describe('Async Operations', () => {
  it('should handle async operations', async () => {
    const promise = service.loadData();
    
    const result = await promise;
    
    expect(result).toBeDefined();
  });

  it('should handle observables', (done) => {
    service.data$.subscribe(data => {
      expect(data).toBeDefined();
      done();
    });
  });
});
```

---

## Coverage

### اجرای Coverage

```bash
npm test -- --coverage
```

### گزارش Coverage

Coverage report در `coverage/` ذخیره می‌شود:

```
coverage/
├── index.html
├── lcov.info
└── ...
```

### مشاهده گزارش

```bash
open coverage/index.html
```

### اهداف Coverage

- **Statements:** > 80%
- **Branches:** > 75%
- **Functions:** > 80%
- **Lines:** > 80%

---

## بهترین شیوه‌ها

### 1. نام‌گذاری تست‌ها

```typescript
// ✅ خوب
it('should convert gregorian date to jalali', () => {});

// ❌ بد
it('test1', () => {});
```

### 2. Arrange-Act-Assert

```typescript
it('should add two numbers', () => {
  // Arrange
  const a = 5;
  const b = 3;
  
  // Act
  const result = add(a, b);
  
  // Assert
  expect(result).toBe(8);
});
```

### 3. یک Assert در هر تست

```typescript
// ✅ خوب
it('should return correct year', () => {
  expect(jalaliDate.year).toBe(1402);
});

it('should return correct month', () => {
  expect(jalaliDate.month).toBe(10);
});

// ❌ بد
it('should return correct date', () => {
  expect(jalaliDate.year).toBe(1402);
  expect(jalaliDate.month).toBe(10);
  expect(jalaliDate.day).toBe(11);
});
```

### 4. استفاده از beforeEach

```typescript
describe('MyComponent', () => {
  let component: MyComponent;
  let fixture: ComponentFixture<MyComponent>;

  beforeEach(() => {
    // Setup
    TestBed.configureTestingModule({...});
    fixture = TestBed.createComponent(MyComponent);
    component = fixture.componentInstance;
  });

  it('test 1', () => {});
  it('test 2', () => {});
});
```

### 5. تست Edge Cases

```typescript
describe('Edge Cases', () => {
  it('should handle null input', () => {
    expect(() => service.process(null)).toThrow();
  });

  it('should handle empty array', () => {
    expect(service.process([])).toEqual([]);
  });

  it('should handle large numbers', () => {
    expect(service.process(Number.MAX_VALUE)).toBeDefined();
  });
});
```

### 6. تست Error Handling

```typescript
it('should throw error for invalid date', () => {
  expect(() => {
    service.jalaliToGregorian(1402, 13, 1);
  }).toThrow('Invalid month');
});

it('should handle errors gracefully', () => {
  const result = service.safeConvert(invalidDate);
  
  expect(result).toBeNull();
});
```

---

## CI/CD Integration

### GitHub Actions

```yaml
name: Tests

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      
      - run: npm install
      - run: npm test -- --coverage
      
      - name: Upload coverage
        uses: codecov/codecov-action@v2
        with:
          files: ./coverage/lcov.info
```

---

## Debugging Tests

### با Chrome DevTools

```bash
npm test -- --inspect-brk
```

سپس در Chrome به `chrome://inspect` بروید.

### با VS Code

```json
{
  "type": "node",
  "request": "launch",
  "name": "Vitest",
  "runtimeExecutable": "npm",
  "runtimeArgs": ["test", "--", "--run"],
  "console": "integratedTerminal"
}
```

---

## منابع

- [Vitest Documentation](https://vitest.dev/)
- [Angular Testing Guide](https://angular.io/guide/testing)
- [Testing Best Practices](https://github.com/goldbergyoni/javascript-testing-best-practices)

---

**آخرین به‌روزرسانی:** 2026-02-18
