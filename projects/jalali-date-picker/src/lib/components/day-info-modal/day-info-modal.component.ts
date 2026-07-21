import {
  Component,
  Input,
  Output,
  EventEmitter,
  ElementRef,
  HostListener,
  AfterViewInit,
  OnDestroy,
  inject,
} from '@angular/core';
import { CommonModule, DOCUMENT } from '@angular/common';
import { DayInfo } from '../../core/models/jalali-date.model';

@Component({
  selector: 'jalali-day-info-modal',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div
      class="modal-overlay"
      (click)="close()"
      role="dialog"
      aria-modal="true"
      [attr.aria-label]="'Day information: ' + (dayInfo?.jalali?.dayName || '')"
    >
      <div class="modal-content" (click)="$event.stopPropagation()">
        <div class="modal-header">
          <h3>{{ dayInfo?.jalali?.dayName }}</h3>
          <button class="close-btn" (click)="close()" aria-label="Close dialog" type="button">
            ×
          </button>
        </div>

        <div class="modal-body" *ngIf="dayInfo">
          <!-- تاریخ‌ها -->
          <div class="date-section">
            <div class="date-item jalali">
              <span class="label">جلالی</span>
              <span class="value">{{ dayInfo.jalali?.formatted }}</span>
            </div>
            <div class="date-item gregorian">
              <span class="label">میلادی</span>
              <span class="value">{{ dayInfo.gregorian?.formatted }}</span>
            </div>
            <div class="date-item hijri">
              <span class="label">قمری</span>
              <span class="value">{{ dayInfo.hijri?.formatted }}</span>
            </div>
          </div>

          <!-- وضعیت تعطیلی -->
          <div class="holiday-section" *ngIf="dayInfo.isHoliday">
            <span class="holiday-badge" [class.official]="dayInfo.holidayType === 'official'">
              {{ dayInfo.holidayType === 'official' ? 'تعطیل رسمی' : 'تعطیل غیررسمی' }}
            </span>
          </div>

          <!-- رویدادها -->
          <div class="events-section" *ngIf="dayInfo.events?.length > 0">
            <h4>رویدادها</h4>
            <ul>
              <li *ngFor="let event of dayInfo.events">{{ event }}</li>
            </ul>
          </div>

          <!-- اطلاعات اضافی -->
          <div class="info-section">
            <span class="season">{{ dayInfo.season }}</span>
            <span class="week">هفته {{ dayInfo.weekNumber }}</span>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      :host {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        z-index: 9999;
        display: flex;
        align-items: center;
        justify-content: center;
        pointer-events: auto;
      }

      .modal-overlay {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        animation: fadeIn 0.3s ease;
      }

      .modal-content {
        background: var(--background, #ffffff);
        border-radius: 12px;
        max-width: 400px;
        width: 90%;
        max-height: 80vh;
        overflow-y: auto;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
        animation: slideIn 0.3s ease;
        position: relative;
        z-index: 10001;
      }

      .modal-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 20px 24px;
        border-bottom: 1px solid var(--border-color, #e5e7eb);
      }

      .modal-header h3 {
        margin: 0;
        color: var(--text-color, #1f2937);
        font-size: 20px;
        font-weight: 600;
      }

      .close-btn {
        background: none;
        border: none;
        font-size: 24px;
        cursor: pointer;
        color: var(--text-color, #1f2937);
        width: 32px;
        height: 32px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 50%;
        transition: background 0.2s;
      }

      .close-btn:hover {
        background: var(--secondary-color, #6366f1);
        color: white;
      }

      .close-btn:focus-visible {
        outline: 2px solid var(--primary-color, #3b82f6);
        outline-offset: 2px;
      }

      .modal-body {
        padding: 24px;
      }

      .date-section {
        display: flex;
        flex-direction: column;
        gap: 12px;
        margin-bottom: 24px;
      }

      .date-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 12px 16px;
        background: var(--background-light, #f8fafc);
        border-radius: 8px;
        border: 1px solid var(--border-color, #e5e7eb);
      }

      .date-item.jalali {
        border-left: 3px solid var(--primary-color, #3b82f6);
      }

      .date-item.gregorian {
        border-left: 3px solid var(--secondary-color, #6366f1);
      }

      .date-item.hijri {
        border-left: 3px solid var(--accent-color, #f59e0b);
      }

      .date-item .label {
        font-size: 14px;
        color: var(--text-muted, #6b7280);
        font-weight: 500;
      }

      .date-item .value {
        font-size: 16px;
        color: var(--text-color, #1f2937);
        font-weight: 600;
      }

      .holiday-section {
        margin-bottom: 24px;
      }

      .holiday-badge {
        display: inline-block;
        padding: 6px 12px;
        border-radius: 6px;
        font-size: 14px;
        font-weight: 600;
        color: white;
      }

      .holiday-badge.official {
        background: var(--primary-color, #3b82f6);
      }

      .holiday-badge:not(.official) {
        background: var(--accent-color, #f59e0b);
      }

      .events-section {
        margin-bottom: 24px;
      }

      .events-section h4 {
        margin: 0 0 12px 0;
        color: var(--text-color, #1f2937);
        font-size: 16px;
        font-weight: 600;
      }

      .events-section ul {
        margin: 0;
        padding-left: 20px;
        list-style: none;
      }

      .events-section li {
        padding: 8px 0;
        color: var(--text-color, #1f2937);
        font-size: 14px;
        position: relative;
      }

      .events-section li:before {
        content: '•';
        position: absolute;
        left: -15px;
        color: var(--primary-color, #3b82f6);
        font-weight: bold;
      }

      .info-section {
        display: flex;
        justify-content: space-between;
        padding-top: 16px;
        border-top: 1px solid var(--border-color, #e5e7eb);
        font-size: 14px;
        color: var(--text-muted, #6b7280);
      }

      .season {
        display: flex;
        align-items: center;
      }

      .week {
        display: flex;
        align-items: center;
      }

      @keyframes fadeIn {
        from {
          opacity: 0;
        }
        to {
          opacity: 1;
        }
      }

      @keyframes slideIn {
        from {
          transform: translateY(-20px);
          opacity: 0;
        }
        to {
          transform: translateY(0);
          opacity: 1;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .modal-overlay,
        .modal-content {
          animation: none;
        }
      }

      @media (max-width: 480px) {
        .modal-content {
          width: 95%;
          max-height: 90vh;
        }

        .modal-header {
          padding: 16px 20px;
        }

        .modal-body {
          padding: 16px;
        }
      }
    `,
  ],
})
export class DayInfoModalComponent {
  @Input() dayInfo: DayInfo;
  @Output() closed = new EventEmitter<void>();

  @HostListener('keydown.escape', ['$event'])
  onEscapeKey(event: KeyboardEvent) {
    event.preventDefault();
    this.close();
  }

  close() {
    this.closed.emit();
  }
}
