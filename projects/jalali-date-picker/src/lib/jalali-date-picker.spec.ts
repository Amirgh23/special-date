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
      providers: [JalaliDateService, ThemeService]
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

  it('should format date correctly', async () => {
    const testDate = new Date(2024, 0, 1); // January 1, 2024
    component.selectedDate = testDate;
    component.ngOnInit();
    
    // Trigger change detection multiple times to ensure stability
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    
    const formatted = component.formattedDate;
    expect(formatted).toBeDefined();
    expect(formatted.length).toBeGreaterThan(0);
    // Check that it contains Persian/Arabic numerals or Latin numerals
    expect(formatted).toMatch(/[\u06F0-\u06F9\u0660-\u0669\d]/);
  });

  it('should toggle calendar visibility', () => {
    expect(component.isCalendarVisible).toBe(false);
    component.toggleCalendar();
    expect(component.isCalendarVisible).toBe(true);
    component.toggleCalendar();
    expect(component.isCalendarVisible).toBe(false);
  });
});
