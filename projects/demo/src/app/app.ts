import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { JalaliDatePickerComponent, ThemeService, JalaliDateService, DateRange, SelectionMode, THEMES } from 'jalali-date-picker';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, JalaliDatePickerComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class AppComponent {
  title = 'تقویم جلالی حرفه‌ای';
  selectedDate: Date = new Date();
  selectedRange: DateRange | null = null;
  selectionMode: SelectionMode = 'single';
  
  popularThemes = THEMES.slice(0, 6);

  constructor(
    private themeService: ThemeService,
    private jalaliDateService: JalaliDateService
  ) {}

  onDateSelect(date: Date) {
    this.selectedDate = date;
    console.log('Selected date:', date);
  }

  onRangeSelect(range: DateRange) {
    this.selectedRange = range;
    console.log('Selected range:', range);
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
}
