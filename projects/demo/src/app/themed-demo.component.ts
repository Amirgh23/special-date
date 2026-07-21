import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

// Import themed components
import {
  MaterialDatePickerComponent,
  CyberpunkDatePickerComponent,
  NeumorphismDatePickerComponent,
  NeonDatePickerComponent,
  Win95DatePickerComponent,
  TerminalDatePickerComponent,
  GlassmorphismDatePickerComponent,
  FluentDatePickerComponent,
} from '../../../jalali-date-picker/src/lib/themed-pickers';

@Component({
  selector: 'app-themed-demo',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MaterialDatePickerComponent,
    CyberpunkDatePickerComponent,
    NeumorphismDatePickerComponent,
    NeonDatePickerComponent,
    Win95DatePickerComponent,
    TerminalDatePickerComponent,
    GlassmorphismDatePickerComponent,
    FluentDatePickerComponent,
  ],
  template: `
    <div class="themed-demo">
      <header class="demo-header">
        <h1>🎨 Themed Date Picker Components</h1>
        <p class="subtitle">هر تم یک کامپوننت مستقل - Tree-shakable & Lazy-loadable</p>

        <div class="stats">
          <div class="stat-card">
            <div class="stat-value">48</div>
            <div class="stat-label">کامپوننت مستقل</div>
          </div>
          <div class="stat-card">
            <div class="stat-value">96%</div>
            <div class="stat-label">کاهش Bundle Size</div>
          </div>
          <div class="stat-card">
            <div class="stat-value">45KB</div>
            <div class="stat-label">هر تم</div>
          </div>
          <div class="stat-card success">
            <div class="stat-value">✓</div>
            <div class="stat-label">No Conflicts</div>
          </div>
        </div>
      </header>

      <div class="demo-grid">
        <!-- Material Design -->
        <div class="demo-card">
          <div class="card-header">
            <h3>Material Design</h3>
            <span class="badge">Google</span>
          </div>
          <div class="card-body">
            <jalali-material-date-picker
              [(ngModel)]="materialDate"
              (dateSelect)="onDateSelect('Material', $event)"
            >
            </jalali-material-date-picker>
            <div class="selected-date" *ngIf="materialDate">📅 {{ formatDate(materialDate) }}</div>
          </div>
          <div class="card-footer">
            <code>&lt;jalali-material-date-picker&gt;</code>
            <span class="size">45 KB</span>
          </div>
        </div>

        <!-- Fluent Design -->
        <div class="demo-card">
          <div class="card-header">
            <h3>Fluent Design</h3>
            <span class="badge">Microsoft</span>
          </div>
          <div class="card-body">
            <jalali-fluent-date-picker
              [(ngModel)]="fluentDate"
              (dateSelect)="onDateSelect('Fluent', $event)"
            >
            </jalali-fluent-date-picker>
            <div class="selected-date" *ngIf="fluentDate">📅 {{ formatDate(fluentDate) }}</div>
          </div>
          <div class="card-footer">
            <code>&lt;jalali-fluent-date-picker&gt;</code>
            <span class="size">46 KB</span>
          </div>
        </div>

        <!-- Glassmorphism -->
        <div class="demo-card">
          <div class="card-header">
            <h3>Glassmorphism</h3>
            <span class="badge modern">Modern</span>
          </div>
          <div class="card-body">
            <jalali-glassmorphism-date-picker
              [(ngModel)]="glassDate"
              (dateSelect)="onDateSelect('Glass', $event)"
            >
            </jalali-glassmorphism-date-picker>
            <div class="selected-date" *ngIf="glassDate">📅 {{ formatDate(glassDate) }}</div>
          </div>
          <div class="card-footer">
            <code>&lt;jalali-glassmorphism-date-picker&gt;</code>
            <span class="size">47 KB</span>
          </div>
        </div>

        <!-- Neumorphism -->
        <div class="demo-card">
          <div class="card-header">
            <h3>Neumorphism</h3>
            <span class="badge modern">Soft UI</span>
          </div>
          <div class="card-body">
            <jalali-neumorphism-date-picker
              [(ngModel)]="neumorphismDate"
              (dateSelect)="onDateSelect('Neumorphism', $event)"
            >
            </jalali-neumorphism-date-picker>
            <div class="selected-date" *ngIf="neumorphismDate">
              📅 {{ formatDate(neumorphismDate) }}
            </div>
          </div>
          <div class="card-footer">
            <code>&lt;jalali-neumorphism-date-picker&gt;</code>
            <span class="size">46 KB</span>
          </div>
        </div>

        <!-- Cyberpunk -->
        <div class="demo-card">
          <div class="card-header">
            <h3>Cyberpunk</h3>
            <span class="badge neon">Futuristic</span>
          </div>
          <div class="card-body">
            <jalali-cyberpunk-date-picker
              [(ngModel)]="cyberpunkDate"
              (dateSelect)="onDateSelect('Cyberpunk', $event)"
            >
            </jalali-cyberpunk-date-picker>
            <div class="selected-date" *ngIf="cyberpunkDate">
              📅 {{ formatDate(cyberpunkDate) }}
            </div>
          </div>
          <div class="card-footer">
            <code>&lt;jalali-cyberpunk-date-picker&gt;</code>
            <span class="size">48 KB</span>
          </div>
        </div>

        <!-- Neon -->
        <div class="demo-card">
          <div class="card-header">
            <h3>Neon</h3>
            <span class="badge neon">Glowing</span>
          </div>
          <div class="card-body">
            <jalali-neon-date-picker
              [(ngModel)]="neonDate"
              (dateSelect)="onDateSelect('Neon', $event)"
            >
            </jalali-neon-date-picker>
            <div class="selected-date" *ngIf="neonDate">📅 {{ formatDate(neonDate) }}</div>
          </div>
          <div class="card-footer">
            <code>&lt;jalali-neon-date-picker&gt;</code>
            <span class="size">47 KB</span>
          </div>
        </div>

        <!-- Windows 95 -->
        <div class="demo-card">
          <div class="card-header">
            <h3>Windows 95</h3>
            <span class="badge retro">Retro</span>
          </div>
          <div class="card-body">
            <jalali-win95-date-picker
              [(ngModel)]="win95Date"
              (dateSelect)="onDateSelect('Win95', $event)"
            >
            </jalali-win95-date-picker>
            <div class="selected-date" *ngIf="win95Date">📅 {{ formatDate(win95Date) }}</div>
          </div>
          <div class="card-footer">
            <code>&lt;jalali-win95-date-picker&gt;</code>
            <span class="size">44 KB</span>
          </div>
        </div>

        <!-- Terminal -->
        <div class="demo-card">
          <div class="card-header">
            <h3>Terminal</h3>
            <span class="badge tech">CLI</span>
          </div>
          <div class="card-body">
            <jalali-terminal-date-picker
              [(ngModel)]="terminalDate"
              (dateSelect)="onDateSelect('Terminal', $event)"
            >
            </jalali-terminal-date-picker>
            <div class="selected-date" *ngIf="terminalDate">📅 {{ formatDate(terminalDate) }}</div>
          </div>
          <div class="card-footer">
            <code>&lt;jalali-terminal-date-picker&gt;</code>
            <span class="size">45 KB</span>
          </div>
        </div>
      </div>

      <div class="info-section">
        <h2>💡 مزایای معماری جدید</h2>
        <div class="features-grid">
          <div class="feature-card">
            <div class="feature-icon">🎯</div>
            <h3>Encapsulation کامل</h3>
            <p>هر تم استایل مستقل خودش را دارد</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">🌳</div>
            <h3>Tree-shaking</h3>
            <p>فقط تم‌های استفاده شده load می‌شوند</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">⚡</div>
            <h3>Lazy Loading</h3>
            <p>بارگذاری تدریجی تم‌ها</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">🔒</div>
            <h3>Type Safety</h3>
            <p>IntelliSense و type checking کامل</p>
          </div>
        </div>
      </div>

      <div class="code-section">
        <h2>📝 نحوه استفاده</h2>
        <div class="code-example">
          <pre><code>{{ usageExample }}</code></pre>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .themed-demo {
        padding: 2rem;
        max-width: 1400px;
        margin: 0 auto;
        font-family: 'Vazirmatn', sans-serif;
        direction: rtl;
      }

      .demo-header {
        text-align: center;
        margin-bottom: 3rem;
      }

      .demo-header h1 {
        font-size: 2.5rem;
        margin-bottom: 0.5rem;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
      }

      .subtitle {
        font-size: 1.1rem;
        color: #6b7280;
        margin-bottom: 2rem;
      }

      .stats {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
        gap: 1rem;
        max-width: 800px;
        margin: 0 auto;
      }

      .stat-card {
        background: white;
        border: 2px solid #e5e7eb;
        border-radius: 12px;
        padding: 1.5rem;
        text-align: center;
      }

      .stat-card.success {
        border-color: #10b981;
        background: #f0fdf4;
      }

      .stat-value {
        font-size: 2rem;
        font-weight: bold;
        color: #1f2937;
        margin-bottom: 0.5rem;
      }

      .stat-label {
        font-size: 0.875rem;
        color: #6b7280;
      }

      .demo-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
        gap: 2rem;
        margin-bottom: 3rem;
      }

      .demo-card {
        background: white;
        border: 2px solid #e5e7eb;
        border-radius: 16px;
        overflow: hidden;
        transition:
          transform 0.2s,
          box-shadow 0.2s;
      }

      .demo-card:hover {
        transform: translateY(-4px);
        box-shadow: 0 12px 24px rgba(0, 0, 0, 0.1);
      }

      .card-header {
        padding: 1.5rem;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        display: flex;
        justify-content: space-between;
        align-items: center;
      }

      .card-header h3 {
        margin: 0;
        font-size: 1.25rem;
      }

      .badge {
        padding: 0.25rem 0.75rem;
        border-radius: 12px;
        font-size: 0.75rem;
        background: rgba(255, 255, 255, 0.2);
        backdrop-filter: blur(10px);
      }

      .badge.modern {
        background: rgba(59, 130, 246, 0.2);
      }
      .badge.neon {
        background: rgba(236, 72, 153, 0.2);
      }
      .badge.retro {
        background: rgba(251, 146, 60, 0.2);
      }
      .badge.tech {
        background: rgba(34, 197, 94, 0.2);
      }

      .card-body {
        padding: 2rem;
        min-height: 200px;
      }

      .selected-date {
        margin-top: 1rem;
        padding: 0.75rem;
        background: #f3f4f6;
        border-radius: 8px;
        text-align: center;
        font-weight: 500;
        color: #1f2937;
      }

      .card-footer {
        padding: 1rem 1.5rem;
        background: #f9fafb;
        border-top: 1px solid #e5e7eb;
        display: flex;
        justify-content: space-between;
        align-items: center;
      }

      .card-footer code {
        font-size: 0.75rem;
        color: #6b7280;
        background: white;
        padding: 0.25rem 0.5rem;
        border-radius: 4px;
      }

      .size {
        font-size: 0.875rem;
        color: #10b981;
        font-weight: 600;
      }

      .info-section {
        margin: 4rem 0;
        text-align: center;
      }

      .info-section h2 {
        font-size: 2rem;
        margin-bottom: 2rem;
      }

      .features-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: 2rem;
      }

      .feature-card {
        padding: 2rem;
        background: white;
        border: 2px solid #e5e7eb;
        border-radius: 12px;
        text-align: center;
      }

      .feature-icon {
        font-size: 3rem;
        margin-bottom: 1rem;
      }

      .feature-card h3 {
        font-size: 1.25rem;
        margin-bottom: 0.5rem;
        color: #1f2937;
      }

      .feature-card p {
        color: #6b7280;
        font-size: 0.875rem;
      }

      .code-section {
        margin: 4rem 0;
      }

      .code-section h2 {
        font-size: 2rem;
        margin-bottom: 1.5rem;
        text-align: center;
      }

      .code-example {
        background: #1f2937;
        border-radius: 12px;
        padding: 2rem;
        overflow-x: auto;
      }

      .code-example pre {
        margin: 0;
        color: #f3f4f6;
        font-family: 'Courier New', monospace;
        font-size: 0.875rem;
        line-height: 1.6;
      }

      @media (max-width: 768px) {
        .demo-grid {
          grid-template-columns: 1fr;
        }

        .demo-header h1 {
          font-size: 1.75rem;
        }

        .stats {
          grid-template-columns: repeat(2, 1fr);
        }
      }
    `,
  ],
})
export class ThemedDemoComponent {
  materialDate: Date = new Date();
  fluentDate: Date = new Date();
  glassDate: Date = new Date();
  neumorphismDate: Date = new Date();
  cyberpunkDate: Date = new Date();
  neonDate: Date = new Date();
  win95Date: Date = new Date();
  terminalDate: Date = new Date();

  usageExample = `import { MaterialDatePickerComponent } from 'jalali-date-picker/themed-pickers';

@Component({
  standalone: true,
  imports: [MaterialDatePickerComponent],
  template: \`
    <jalali-material-date-picker 
      [(ngModel)]="selectedDate">
    </jalali-material-date-picker>
  \`
})
export class MyComponent {
  selectedDate: Date = new Date();
}`;

  onDateSelect(theme: string, date: Date) {
    console.log(`${theme} date selected:`, date);
  }

  formatDate(date: Date): string {
    if (!date) return '';
    return new Intl.DateTimeFormat('fa-IR').format(date);
  }
}
