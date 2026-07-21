import {
  Component,
  ViewEncapsulation,
  Input,
  Output,
  EventEmitter,
  forwardRef,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  OnInit,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NG_VALUE_ACCESSOR, ControlValueAccessor } from '@angular/forms';
import { JalaliDatePickerComponent } from '../../components/date-picker/jalali-date-picker.component';
import { DatePickerValue, DateRange } from '../../core/models/jalali-date.model';
import { JalaliDateService } from '../../core/services/jalali-date.service';
import { ThemeService } from '../../core/services/theme.service';

/**
 * GlassmorphismDatePickerComponent
 * کامپوننت مستقل با تم glassmorphism
 */
@Component({
  selector: 'jalali-glassmorphism-date-picker',
  standalone: true,
  imports: [CommonModule, FormsModule, JalaliDatePickerComponent],
  providers: [
    JalaliDateService,
    ThemeService,
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => GlassmorphismDatePickerComponent),
      multi: true,
    },
  ],
  template: `
    <jalali-date-picker
      class="glassmorphism-theme"
      [selectedDate]="selectedDate"
      [selectionMode]="selectionMode"
      [selectedRange]="selectedRange"
      [selectedDates]="selectedDates"
      [minDate]="minDate"
      [maxDate]="maxDate"
      (dateSelect)="onDateSelect($event)"
      (rangeSelect)="onRangeSelect($event)"
      (multipleSelect)="onMultipleSelect($event)"
    >
    </jalali-date-picker>
  `,
  styleUrls: ['./glassmorphism-date-picker.component.scss'],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GlassmorphismDatePickerComponent implements ControlValueAccessor, OnInit {
  @Input() selectedDate: Date | null = null;
  @Input() selectionMode: 'single' | 'range' | 'multiple' = 'single';
  @Input() selectedRange: DateRange | null = null;
  @Input() selectedDates: Date[] = [];
  @Input() minDate: Date | null = null;
  @Input() maxDate: Date | null = null;

  @Output() dateSelect = new EventEmitter<Date>();
  @Output() rangeSelect = new EventEmitter<DateRange>();
  @Output() multipleSelect = new EventEmitter<Date[]>();

  private onChange: (value: DatePickerValue) => void = () => {};
  private onTouched: () => void = () => {};

  constructor(
    private cdr: ChangeDetectorRef,
    private jalaliDateService: JalaliDateService,
    private themeService: ThemeService,
  ) {}

  ngOnInit() {
    // Ensure services are initialized
    if (!this.selectedDate) {
      this.selectedDate = this.jalaliDateService.today();
    }
  }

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
    } else if (this.selectionMode === 'multiple') {
      this.selectedDates = Array.isArray(value) ? (value as Date[]) : [];
    } else {
      this.selectedDate = value instanceof Date ? value : null;
    }
    this.cdr.markForCheck();
  }

  registerOnChange(fn: (value: DatePickerValue) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    // Handle disabled state if needed
  }

  onDateSelect(date: Date): void {
    this.selectedDate = date;
    this.onChange(date);
    this.onTouched();
    this.dateSelect.emit(date);
    this.cdr.markForCheck();
  }

  onRangeSelect(range: DateRange): void {
    this.selectedRange = range;
    this.onChange(range);
    this.onTouched();
    this.rangeSelect.emit(range);
    this.cdr.markForCheck();
  }

  onMultipleSelect(dates: Date[]): void {
    this.selectedDates = dates;
    this.onChange(dates);
    this.onTouched();
    this.multipleSelect.emit(dates);
    this.cdr.markForCheck();
  }
}
