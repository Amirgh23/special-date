import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  JalaliDatePickerComponent,
  ThemeService,
  JalaliDateService,
  DateRange,
  SelectionMode,
  THEMES,
} from 'jalali-date-picker';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, JalaliDatePickerComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.scss'],
})
export class AppComponent {
  title = 'تقویم جلالی حرفه‌ای - معماری جدید';
  selectedDate: Date = new Date();
  selectedRange: DateRange | null = null;
  selectionMode: SelectionMode = 'single';

  // تاریخ‌های جداگانه برای هر تم
  materialDate: Date = new Date();
  cyberpunkDate: Date = new Date();
  neumorphismDate: Date = new Date();
  neonDate: Date = new Date();
  win95Date: Date = new Date();
  terminalDate: Date = new Date();

  popularThemes = THEMES.slice(0, 6);

  // لیست تم‌های نمایشی
  themedComponents = [
    {
      name: 'Material Design',
      theme: 'material',
      description: 'طراحی مدرن گوگل',
      bundleSize: '45 KB',
    },
    {
      name: 'Cyberpunk',
      theme: 'cyberpunk',
      description: 'آینده‌نگر و نئونی',
      bundleSize: '48 KB',
    },
    { name: 'Neumorphism', theme: 'neumorphism', description: 'نرم و برجسته', bundleSize: '46 KB' },
    { name: 'Neon', theme: 'neon', description: 'درخشان و رنگارنگ', bundleSize: '47 KB' },
    { name: 'Windows 95', theme: 'win95', description: 'نوستالژیک و کلاسیک', bundleSize: '44 KB' },
    { name: 'Terminal', theme: 'terminal', description: 'خط فرمان', bundleSize: '45 KB' },
  ];

  currentTheme = 'material';

  constructor(
    private themeService: ThemeService,
    private jalaliDateService: JalaliDateService,
  ) {}

  onDateSelect(date: Date) {
    this.selectedDate = date;
    console.log('Selected date:', date);
  }

  onRangeSelect(range: DateRange) {
    this.selectedRange = range;
    console.log('Selected range:', range);
  }

  onThemedDateSelect(themeName: string, date: Date) {
    console.log(`${themeName} date selected:`, date);
  }

  setTheme(theme: string) {
    this.currentTheme = theme;
    this.themeService.setTheme(theme as any);
  }

  formatSelectedDate(): string {
    if (this.selectionMode === 'range' && this.selectedRange) {
      const start = this.selectedRange.start;
      const end = this.selectedRange.end;
      if (start && end) {
        const startJalali = this.jalaliDateService.gregorianToJalali(start);
        const endJalali = this.jalaliDateService.gregorianToJalali(end);
        return `${startJalali.formatted} تا ${endJalali.formatted}`;
      }
      if (start) {
        const startJalali = this.jalaliDateService.gregorianToJalali(start);
        return `از ${startJalali.formatted}`;
      }
      return '';
    }

    if (this.selectedDate) {
      const jalaliDate = this.jalaliDateService.gregorianToJalali(this.selectedDate);
      return jalaliDate.formatted;
    }

    return '';
  }

  formatDate(date: Date): string {
    if (date) {
      const jalaliDate = this.jalaliDateService.gregorianToJalali(date);
      return jalaliDate.formatted;
    }
    return '';
  }
}
