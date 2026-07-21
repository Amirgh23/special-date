import {
  Component,
  DestroyRef,
  ElementRef,
  EventEmitter,
  HostListener,
  Input,
  OnInit,
  Output,
  ViewChild,
  ViewEncapsulation,
  forwardRef,
  inject,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import {
  DatePickerValue,
  DateRange,
  DayInfo,
  SelectionMode,
} from '../../core/models/jalali-date.model';
import { ColorPalette, ThemeConfig } from '../../core/models/theme.model';
import { JalaliDateService } from '../../core/services/jalali-date.service';
import { ThemeService } from '../../core/services/theme.service';

import { JalaliCalendarComponent } from '../calendar/jalali-calendar.component';
import { CalendarSwitchComponent } from '../calendar-switch/calendar-switch.component';
import { ColorPickerComponent } from '../color-picker/color-picker.component';
import { DayInfoModalComponent } from '../day-info-modal/day-info-modal.component';
import { ThemeSelectorComponent } from '../theme-selector/theme-selector.component';

@Component({
  selector: 'jalali-date-picker',
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => JalaliDatePickerComponent),
      multi: true,
    },
  ],
  imports: [
    CommonModule,
    CalendarSwitchComponent,
    ColorPickerComponent,
    ThemeSelectorComponent,
    JalaliCalendarComponent,
    DayInfoModalComponent,
  ],
  template: `
    <div
      class="jalali-date-picker date-picker-container"
      [class]="currentTheme?.name + '-theme'"
      [attr.data-theme]="currentTheme?.name"
      [style.--primary-color]="currentPalette?.primary"
      [style.--secondary-color]="currentPalette?.secondary"
      [style.--accent-color]="currentPalette?.accent"
      [style.--background]="currentPalette?.background"
      [style.--text-color]="currentPalette?.text"
      [style.--border-color]="currentPalette?.border"
      [style.--background-light]="backgroundLight"
      [style.--text-muted]="textMuted"
      role="application"
      [attr.aria-label]="'Date picker'"
      [attr.aria-expanded]="isCalendarVisible"
    >
      <!-- input field -->
      <div class="date-input-container">
        <input
          type="text"
          class="date-input"
          [value]="formattedDate"
          placeholder="انتخاب تاریخ"
          (click)="openCalendar()"
          (focus)="openCalendar()"
          (keydown)="onInputKeydown($event)"
          [disabled]="isDisabled"
          readonly
          [attr.aria-label]="'Selected date: ' + formattedDate"
          aria-haspopup="dialog"
          [attr.aria-expanded]="isCalendarVisible"
        />
        <button
          class="date-input-btn"
          (click)="toggleCalendar()"
          [attr.aria-label]="isCalendarVisible ? 'Close calendar' : 'Open calendar'"
          [attr.aria-expanded]="isCalendarVisible"
          aria-haspopup="dialog"
        >
          📅
        </button>
      </div>

      <!-- calendar popup -->
      <div
        #calendarPopup
        class="calendar-popup"
        [class.visible]="isCalendarVisible"
        [style.top]="popupPosition.top"
        [style.left]="popupPosition.left"
        role="dialog"
        [attr.aria-modal]="isCalendarVisible"
        [attr.aria-label]="'Calendar'"
        [attr.aria-hidden]="!isCalendarVisible"
      >
        <!-- calendar switch -->
        <div class="calendar-header">
          <jalali-calendar-switch
            [calendarType]="calendarType"
            (calendarChange)="onCalendarChange($event)"
          ></jalali-calendar-switch>

          <button
            class="theme-btn"
            (click)="toggleThemeSelector()"
            [attr.aria-label]="'Theme settings'"
            [attr.aria-expanded]="isThemeSelectorVisible"
            aria-haspopup="menu"
          >
            🎨
          </button>
        </div>

        <!-- theme selector -->
        <div
          class="theme-panel"
          [class.visible]="isThemeSelectorVisible"
          role="menu"
          [attr.aria-hidden]="!isThemeSelectorVisible"
        >
          <jalali-theme-selector></jalali-theme-selector>
          <jalali-color-picker></jalali-color-picker>
        </div>

        <!-- calendar -->
        <jalali-calendar
          [calendarType]="calendarType"
          [selectedDate]="selectedDate"
          [selectionMode]="selectionMode"
          [selectedRange]="selectedRange"
          [selectedDates]="selectedDates"
          [minDate]="minDate"
          [maxDate]="maxDate"
          (dateSelect)="onDateSelect($event)"
          (monthChange)="onMonthChange($event)"
        ></jalali-calendar>
      </div>

      <!-- day info modal - rendered outside popup for proper stacking -->
      <jalali-day-info-modal
        *ngIf="selectedDayInfo"
        [dayInfo]="selectedDayInfo"
        (closed)="selectedDayInfo = null"
      ></jalali-day-info-modal>
    </div>
  `,
  styles: [
    `
      .date-picker-container {
        position: relative;
        display: inline-block;
        width: 100%;
        max-width: 300px;
        z-index: 1;
      }

      .date-input-container {
        position: relative;
      }

      .date-input {
        width: 100%;
        padding: 12px 40px 12px 16px;
        border: 1px solid var(--border-color);
        border-radius: 8px;
        background: var(--background);
        color: var(--text-color);
        font-size: 16px;
        cursor: pointer;
        transition: all 0.2s;
      }

      .date-input:focus {
        outline: none;
        border-color: var(--primary-color);
        box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
      }

      .date-input-btn {
        position: absolute;
        right: 8px;
        top: 50%;
        transform: translateY(-50%);
        background: var(--background-light);
        border: none;
        border-radius: 6px;
        width: 32px;
        height: 32px;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        color: var(--text-color);
        transition: all 0.2s;
      }

      .date-input-btn:hover {
        background: var(--secondary-color);
        color: white;
      }

      .calendar-popup {
        position: absolute;
        background: var(--background);
        border: 1px solid var(--border-color);
        border-radius: 12px;
        box-shadow: 0 12px 48px rgba(0, 0, 0, 0.15);
        z-index: 1000;
        min-width: 320px;
        max-width: 95vw;
        max-height: 80vh;
        overflow-y: auto;
        opacity: 0;
        visibility: hidden;
        pointer-events: none;
        transform: translateY(-10px) scale(0.95);
        transition:
          opacity 0.2s ease,
          visibility 0.2s ease,
          transform 0.2s ease;
        will-change: transform, opacity;
      }

      .calendar-popup.visible {
        opacity: 1;
        visibility: visible;
        pointer-events: auto;
        transform: translateY(0) scale(1);
      }

      .calendar-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 16px 20px;
        border-bottom: 1px solid var(--border-color);
      }

      .theme-btn {
        background: var(--background-light);
        border: 1px solid var(--border-color);
        border-radius: 6px;
        width: 32px;
        height: 32px;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        color: var(--text-color);
        transition: all 0.2s;
      }

      .theme-btn:hover {
        background: var(--secondary-color);
        color: white;
        border-color: var(--secondary-color);
      }

      .theme-panel {
        padding: 0 16px;
        border-top: 1px solid var(--border-color);
        max-height: 0;
        overflow-y: auto;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
      }

      .theme-panel.visible {
        opacity: 1;
        visibility: visible;
        max-height: 200px;
        padding: 16px;
      }

      @media (max-width: 600px) {
        .date-picker-container {
          max-width: 100%;
        }

        .date-input {
          font-size: 16px; /* Prevents zoom on iOS */
          padding: 14px 40px 14px 16px;
        }

        .calendar-popup {
          position: fixed;
          top: 50% !important;
          left: 50% !important;
          transform: translate(-50%, -50%) scale(0.9);
          min-width: calc(100vw - 32px);
          max-width: calc(100vw - 32px);
          max-height: calc(100vh - 32px);
          overflow-y: auto;
          border-radius: 16px;
        }

        .calendar-popup.visible {
          transform: translate(-50%, -50%) scale(1);
        }

        .theme-panel.visible {
          max-height: 150px;
        }
      }

      /* Focus visible for better keyboard navigation */
      .date-input:focus-visible,
      .date-input-btn:focus-visible,
      .theme-btn:focus-visible {
        outline: 2px solid var(--primary-color);
        outline-offset: 2px;
      }

      /* Reduced motion preference */
      @media (prefers-reduced-motion: reduce) {
        .calendar-popup,
        .theme-panel {
          transition: none;
        }
      }
    `,
  ],
})
export class JalaliDatePickerComponent implements OnInit, ControlValueAccessor {
  @Input() selectedDate: Date;
  @Input() selectionMode: SelectionMode = 'single';
  @Input() selectedRange: DateRange | null = null;
  @Input() selectedDates: Date[] = [];
  @Input() minDate: Date | null = null;
  @Input() maxDate: Date | null = null;

  @Output() dateSelect = new EventEmitter<Date>();
  @Output() rangeSelect = new EventEmitter<DateRange>();
  @Output() multipleSelect = new EventEmitter<Date[]>();
  @Output() calendarTypeChange = new EventEmitter<'jalali' | 'gregorian' | 'hijri'>();

  @ViewChild('calendarPopup') calendarPopupRef: ElementRef;

  popupPosition = { top: '0px', left: '0px' };
  isCalendarVisible = false;
  isThemeSelectorVisible = false;
  calendarType: 'jalali' | 'gregorian' | 'hijri' = 'jalali';
  selectedDayInfo: DayInfo;

  isDisabled = false;

  currentTheme: ThemeConfig;
  currentPalette: ColorPalette;

  private readonly destroyRef = inject(DestroyRef);
  private readonly elementRef = inject(ElementRef);
  private onChange: (value: DatePickerValue) => void = () => {};
  private onTouched: () => void = () => {};

  constructor(
    private jalaliDateService: JalaliDateService,
    private themeService: ThemeService,
  ) {
    this.currentTheme = this.themeService.getCurrentTheme();
    this.currentPalette = this.themeService.getCurrentPalette();

    this.themeService.currentTheme$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((theme) => {
      this.currentTheme = theme;
    });

    this.themeService.colorPalette$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((palette) => {
        this.currentPalette = palette;
      });
  }

  get backgroundLight(): string {
    return this.currentTheme?.isDark ? '#374151' : '#f8fafc';
  }

  get textMuted(): string {
    return this.currentTheme?.isDark ? '#9ca3af' : '#6b7280';
  }

  ngOnInit() {
    if (!this.selectedDate) {
      this.selectedDate = this.jalaliDateService.today();
    }

    if (this.selectionMode === 'range' && !this.selectedRange) {
      this.selectedRange = { start: null, end: null };
    }

    if (this.selectionMode === 'multiple' && !this.selectedDates) {
      this.selectedDates = [];
    }
  }

  // ControlValueAccessor
  writeValue(value: DatePickerValue): void {
    if (this.selectionMode === 'range') {
      if (
        value &&
        typeof value === 'object' &&
        !Array.isArray(value) &&
        'start' in value &&
        'end' in value
      ) {
        this.selectedRange = value as DateRange;
      } else {
        this.selectedRange = { start: null, end: null };
      }
      return;
    }

    if (this.selectionMode === 'multiple') {
      this.selectedDates = Array.isArray(value) ? (value as Date[]) : [];
      return;
    }

    this.selectedDate = value instanceof Date ? value : this.jalaliDateService.today();
  }

  registerOnChange(fn: (value: DatePickerValue) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.isDisabled = isDisabled;
    if (isDisabled) {
      this.isCalendarVisible = false;
      this.isThemeSelectorVisible = false;
    }
  }

  get formattedDate(): string {
    if (this.selectionMode === 'range') {
      const start = this.selectedRange?.start;
      const end = this.selectedRange?.end;
      if (start && end) {
        return `${this.formatForCurrentCalendar(start)} - ${this.formatForCurrentCalendar(end)}`;
      }
      if (start) {
        return `از ${this.formatForCurrentCalendar(start)} ...`;
      }
      return '';
    }

    if (this.selectionMode === 'multiple') {
      const count = (this.selectedDates || []).length;
      if (count === 0) return '';
      if (count === 1) return this.formatForCurrentCalendar(this.selectedDates[0]);
      return `${count} تاریخ انتخاب شده`;
    }

    if (!this.selectedDate) return '';
    return this.formatForCurrentCalendar(this.selectedDate);
  }

  private formatForCurrentCalendar(date: Date): string {
    if (this.calendarType === 'jalali') {
      return this.jalaliDateService.gregorianToJalali(date).formatted;
    }

    if (this.calendarType === 'hijri') {
      return this.jalaliDateService.gregorianToHijri(date).formatted;
    }

    return date.toLocaleDateString('fa-IR');
  }

  toggleCalendar() {
    if (this.isDisabled) return;
    this.isCalendarVisible = !this.isCalendarVisible;
    if (this.isCalendarVisible) {
      this.isThemeSelectorVisible = false;
      this.updatePopupPosition();
    }
  }

  openCalendar() {
    if (this.isDisabled) return;
    this.isCalendarVisible = true;
    this.isThemeSelectorVisible = false;
    this.updatePopupPosition();
  }

  private updatePopupPosition() {
    setTimeout(() => {
      const inputContainer = this.elementRef.nativeElement.querySelector('.date-input-container');
      const popup = this.elementRef.nativeElement.querySelector('.calendar-popup');

      if (!inputContainer || !popup) return;

      const inputRect = inputContainer.getBoundingClientRect();
      const popupRect = popup.getBoundingClientRect();
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      const scrollLeft = window.pageXOffset || document.documentElement.scrollLeft;

      const popupWidth = popupRect.width || 320;
      const popupHeight = popupRect.height || 450;
      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;

      // Calculate horizontal position
      let left = inputRect.left + scrollLeft;
      if (left + popupWidth > viewportWidth - 16) {
        left = Math.max(16, viewportWidth - popupWidth - 16) + scrollLeft;
      }

      // Calculate vertical position
      let top = inputRect.bottom + scrollTop + 8;
      if (top + popupHeight > viewportHeight + scrollTop - 16) {
        top = Math.max(16, inputRect.top + scrollTop - popupHeight - 8);
      }

      this.popupPosition = {
        top: `${top}px`,
        left: `${left}px`,
      };
    }, 0);
  }

  toggleThemeSelector() {
    if (this.isDisabled) return;
    this.isThemeSelectorVisible = !this.isThemeSelectorVisible;
  }

  onCalendarChange(type: 'jalali' | 'gregorian' | 'hijri') {
    this.calendarType = type;
    this.calendarTypeChange.emit(type);
  }

  onDateSelect(date: Date) {
    if (this.selectionMode === 'range') {
      const range = this.selectedRange ?? { start: null, end: null };

      if (!range.start || (range.start && range.end)) {
        this.selectedRange = { start: date, end: null };
        return;
      }

      const start = range.start;
      const end = date;
      const normalized: DateRange =
        start.getTime() <= end.getTime() ? { start, end } : { start: end, end: start };

      this.selectedRange = normalized;
      this.rangeSelect.emit(normalized);
      this.onChange(normalized);
      this.onTouched();
      this.isCalendarVisible = false;
      return;
    }

    if (this.selectionMode === 'multiple') {
      const prev = this.selectedDates ?? [];
      const exists = prev.some((d) => this.jalaliDateService.isSameDay(d, date));
      const next = exists
        ? prev.filter((d) => !this.jalaliDateService.isSameDay(d, date))
        : [...prev, date];
      this.selectedDates = next;
      this.multipleSelect.emit(next);
      this.onChange(next);
      return;
    }

    this.selectedDate = date;
    this.selectedDayInfo = this.jalaliDateService.getDayInfo(date);
    this.dateSelect.emit(date);
    this.onChange(date);
    this.onTouched();
    this.isCalendarVisible = false;
  }

  onMonthChange(event: { year: number; month: number }) {
    console.log('Month changed:', event);
  }

  onInputKeydown(event: KeyboardEvent) {
    switch (event.key) {
      case 'Enter':
      case ' ':
        event.preventDefault();
        this.toggleCalendar();
        break;
      case 'Escape':
        if (this.isCalendarVisible) {
          event.preventDefault();
          this.isCalendarVisible = false;
          this.isThemeSelectorVisible = false;
        }
        break;
      case 'ArrowDown':
        event.preventDefault();
        this.openCalendar();
        break;
    }
  }

  onClickOutside(event: MouseEvent) {
    const target = event.target as HTMLElement;
    const container = this.elementRef.nativeElement.querySelector('.date-picker-container');
    const popup = this.elementRef.nativeElement.querySelector('.calendar-popup');

    if (container && !container.contains(target) && popup && !popup.contains(target)) {
      this.isCalendarVisible = false;
      this.isThemeSelectorVisible = false;
      this.onTouched();
    }
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    if (this.isCalendarVisible || this.isThemeSelectorVisible) {
      this.onClickOutside(event);
    }
  }
}
