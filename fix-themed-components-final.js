const fs = require('fs');
const path = require('path');

const themedPickersDir = path.join(__dirname, 'projects/jalali-date-picker/src/lib/themed-pickers');

const themes = [
  'material', 'material-you', 'fluent', 'hig', 'neumorphism', 'glassmorphism', 'claymorphism',
  'neon', 'synthwave', 'cyberpunk', 'vaporwave', 'glitch', 'retrowave',
  'win95', 'retro80s', 'retro90s', 'vintage', 'artdeco', 'midcentury', 'retrofuturism',
  'minimal', 'modern', 'corporate', 'swiss', 'brutalism',
  'paper', 'doodle', 'organic', 'earthy',
  'memphis', 'bauhaus', 'steampunk', 'y2k',
  'terminal', 'hud', 'scifi', 'luxury', 'aurora', 'desert', 'forest', 'ocean',
  'dark', 'sunset', 'rose', 'pastel', 'midnight', 'monochrome', 'gradient'
];

// Convert theme name to component class name
function toComponentName(theme) {
  return theme
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join('') + 'DatePickerComponent';
}

// Convert theme name to selector
function toSelector(theme) {
  return 'jalali-' + theme + '-date-picker';
}

themes.forEach(theme => {
  const componentName = toComponentName(theme);
  const selector = toSelector(theme);
  const componentFile = path.join(themedPickersDir, theme, `${theme}-date-picker.component.ts`);

  if (!fs.existsSync(componentFile)) {
    console.log(`⚠️  File not found: ${componentFile}`);
    return;
  }

  const template = `
    <jalali-date-picker 
      class="${theme}-theme"
      [selectedDate]="selectedDate"
      [selectionMode]="selectionMode"
      [selectedRange]="selectedRange"
      [selectedDates]="selectedDates"
      [minDate]="minDate"
      [maxDate]="maxDate"
      (dateSelect)="onDateSelect($event)"
      (rangeSelect)="onRangeSelect($event)"
      (multipleSelect)="onMultipleSelect($event)">
    </jalali-date-picker>
  `;

  const componentCode = `import {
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
 * ${componentName}
 * کامپوننت مستقل با تم ${theme}
 */
@Component({
  selector: '${selector}',
  standalone: true,
  imports: [CommonModule, FormsModule, JalaliDatePickerComponent],
  providers: [
    JalaliDateService,
    ThemeService,
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ${componentName}),
      multi: true,
    },
  ],
  template: \`${template}\`,
  styleUrls: ['./${theme}-date-picker.component.scss'],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ${componentName} implements ControlValueAccessor, OnInit {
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
    private themeService: ThemeService
  ) {}

  ngOnInit() {
    // Ensure services are initialized
    if (!this.selectedDate) {
      this.selectedDate = this.jalaliDateService.today();
    }
  }

  writeValue(value: DatePickerValue): void {
    if (this.selectionMode === 'range') {
      if (value && typeof value === 'object' && !Array.isArray(value) && 'start' in value && 'end' in value) {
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
`;

  fs.writeFileSync(componentFile, componentCode, 'utf8');
  console.log(`✅ Fixed: ${theme}`);
});

console.log('\n✨ All 48 themed components have been fixed with proper service injection!');
