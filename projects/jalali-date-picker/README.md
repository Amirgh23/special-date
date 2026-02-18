# 📅 Jalali Date Picker for Angular

A comprehensive and professional Angular library for working with Jalali (Persian), Gregorian, and Hijri calendars.

## Features

- 🌍 Support for three calendar systems (Jalali, Gregorian, Hijri)
- 🎨 20+ beautiful themes
- 🌙 Dark/Light mode support
- 📅 Multiple selection modes (single, range, multiple)
- 🎯 Iranian holidays and events
- ⚡ High performance with OnPush change detection
- 🎨 Full customization support
- ♿ Accessibility compliant
- 📱 Responsive design

## Installation

```bash
npm install jalali-date-picker
```

## Quick Start

```typescript
import { JalaliDatePickerComponent } from 'jalali-date-picker';

@Component({
  standalone: true,
  imports: [JalaliDatePickerComponent],
  template: `
    <jalali-date-picker 
      [selectedDate]="selectedDate"
      (dateSelect)="onDateSelect($event)">
    </jalali-date-picker>
  `
})
export class AppComponent {
  selectedDate = new Date();
  
  onDateSelect(date: Date) {
    console.log('Selected:', date);
  }
}
```

## Documentation

For complete documentation, examples, and API reference, visit the [main repository](../../README.md).

## Building

```bash
npm run build:lib
```

## Testing

```bash
npm test
```

## License

MIT © 2026

