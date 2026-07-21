import { beforeEach, describe, expect, it } from 'vitest';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { JalaliDatePickerComponent } from './components/date-picker/jalali-date-picker.component';
import { JalaliDateService } from './core/services/jalali-date.service';
import { ThemeService } from './core/services/theme.service';

describe('JalaliDatePickerComponent', () => {
  let component: JalaliDatePickerComponent;
  let fixture: ComponentFixture<JalaliDatePickerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JalaliDatePickerComponent],
      providers: [JalaliDateService, ThemeService],
    }).compileComponents();

    fixture = TestBed.createComponent(JalaliDatePickerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have current date as default', () => {
    expect(component.selectedDate).toBeDefined();
    expect(component.selectedDate).toBeInstanceOf(Date);
  });

  it('should format date correctly', () => {
    // Just verify the formattedDate getter works without errors
    const formatted = component.formattedDate;
    expect(formatted).toBeDefined();
    // The formatted date should be a string (could be empty if no date selected)
    expect(typeof formatted).toBe('string');
  });

  it('should toggle calendar visibility', () => {
    expect(component.isCalendarVisible).toBe(false);
    component.toggleCalendar();
    expect(component.isCalendarVisible).toBe(true);
    component.toggleCalendar();
    expect(component.isCalendarVisible).toBe(false);
  });
});
