import {
  Component,
  ViewEncapsulation,
  Input,
  Output,
  EventEmitter,
  forwardRef,
  ChangeDetectionStrategy,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NG_VALUE_ACCESSOR, ControlValueAccessor } from '@angular/forms';
import { JalaliDatePickerComponent } from '../../components/date-picker/jalali-date-picker.component';
import { DatePickerValue, DateRange } from '../../core/models/jalali-date.model';

/**
 * Material Design Date Picker
 * کامپوننت مستقل با تم Material Design
 */
@Component({
  selector: 'jalali-material-date-picker',
  standalone: true,
  imports: [CommonModule, FormsModule, JalaliDatePickerComponent],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => MaterialDatePickerComponent),
      multi: true,
    },
  ],
  template: `
    <jalali-date-picker
      class="material-theme"
      [selectedDate]="selectedDate"
      [selectionMode]="selectionMode"
      [minDate]="minDate"
      [maxDate]="maxDate"
      (dateSelect)="onDateSelect($event)"
      (rangeSelect)="onRangeSelect($event)"
      (multipleSelect)="onMultipleSelect($event)">
    </jalali-date-picker>
  `,
  styleUrls: ['./material-date-picker.component.scss'],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MaterialDatePickerComponent implements ControlValueAccessor {
  @Input() selectedDate: Date | null = null;
  @Input() selectionMode: 'single' | 'range' | 'multiple' = 'single';
  @Input() minDate: Date | null = null;
  @Input() maxDate: Date | null = null;

  @Output() dateSelect = new EventEmitter<Date>();
  @Output() rangeSelect = new EventEmitter<DateRange>();
  @Output() multipleSelect = new EventEmitter<Date[]>();

  private onChange: (value: DatePickerValue) => void = () => {};
  private onTouched: () => void = () => {};

  writeValue(value: DatePickerValue): void {
    if (value instanceof Date) {
      this.selectedDate = value;
    }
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
  }

  onRangeSelect(range: DateRange): void {
    this.onChange(range);
    this.onTouched();
    this.rangeSelect.emit(range);
  }

  onMultipleSelect(dates: Date[]): void {
    this.onChange(dates);
    this.onTouched();
    this.multipleSelect.emit(dates);
  }
}
