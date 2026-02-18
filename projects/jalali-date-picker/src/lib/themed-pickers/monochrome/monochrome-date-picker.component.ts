import { Component, ViewEncapsulation, Input, Output, EventEmitter, forwardRef, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NG_VALUE_ACCESSOR, ControlValueAccessor } from '@angular/forms';
import { JalaliDatePickerComponent } from '../../components/date-picker/jalali-date-picker.component';

/**
 * Monochrome Date Picker
 * کامپوننت مستقل با تم Monochrome
 */
@Component({
  selector: 'jalali-monochrome-date-picker',
  standalone: true,
  imports: [CommonModule, FormsModule, JalaliDatePickerComponent],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => MonochromeDatePickerComponent),
      multi: true,
    },
  ],
  template: `
    <jalali-date-picker 
      class="monochrome-theme"
      [selectedDate]="selectedDate"
      [selectionMode]="selectionMode"
      [minDate]="minDate"
      [maxDate]="maxDate"
      (dateSelect)="dateSelect.emit($event)"
      (rangeSelect)="rangeSelect.emit($event)"
      (multipleSelect)="multipleSelect.emit($event)">
    </jalali-date-picker>
  `,
  styleUrls: ['./monochrome-date-picker.component.scss'],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MonochromeDatePickerComponent implements ControlValueAccessor {
  @Input() selectedDate: Date;
  @Input() selectionMode: 'single' | 'range' | 'multiple' = 'single';
  @Input() minDate: Date | null = null;
  @Input() maxDate: Date | null = null;
  
  @Output() dateSelect = new EventEmitter<Date>();
  @Output() rangeSelect = new EventEmitter<any>();
  @Output() multipleSelect = new EventEmitter<Date[]>();

  private onChange: (value: any) => void = () => {};
  private onTouched: () => void = () => {};

  writeValue(value: any): void {
    if (value instanceof Date) {
      this.selectedDate = value;
    }
  }

  registerOnChange(fn: (value: any) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    // Handle disabled state if needed
  }

}