/**
 * Generate Themed Components
 * تولید خودکار کامپوننت‌های تم‌دار
 */

const fs = require('fs');
const path = require('path');

// لیست تمام تم‌ها
const themes = [
  // System & Material
  { name: 'material', displayName: 'Material Design', category: 'system' },
  { name: 'material-you', displayName: 'Material You', category: 'system' },
  { name: 'fluent', displayName: 'Fluent Design', category: 'system' },
  { name: 'hig', displayName: 'Human Interface Guidelines', category: 'system' },
  { name: 'neumorphism', displayName: 'Neumorphism', category: 'system' },
  { name: 'glassmorphism', displayName: 'Glassmorphism', category: 'system' },
  { name: 'claymorphism', displayName: 'Claymorphism', category: 'system' },
  
  // Neon & Cyberpunk
  { name: 'neon', displayName: 'Neon', category: 'neon' },
  { name: 'synthwave', displayName: 'Synthwave', category: 'neon' },
  { name: 'cyberpunk', displayName: 'Cyberpunk', category: 'neon' },
  { name: 'vaporwave', displayName: 'Vaporwave', category: 'neon' },
  { name: 'glitch', displayName: 'Glitch', category: 'neon' },
  { name: 'retrowave', displayName: 'Retrowave', category: 'neon' },
  
  // Retro & Vintage
  { name: 'win95', displayName: 'Windows 95', category: 'retro' },
  { name: 'retro80s', displayName: 'Retro 80s', category: 'retro' },
  { name: 'retro90s', displayName: 'Retro 90s', category: 'retro' },
  { name: 'vintage', displayName: 'Vintage', category: 'retro' },
  { name: 'artdeco', displayName: 'Art Deco', category: 'retro' },
  { name: 'midcentury', displayName: 'Mid-Century', category: 'retro' },
  { name: 'retrofuturism', displayName: 'Retro Futurism', category: 'retro' },
  
  // Minimal & Modern
  { name: 'minimal', displayName: 'Minimal', category: 'minimal' },
  { name: 'modern', displayName: 'Modern', category: 'minimal' },
  { name: 'corporate', displayName: 'Corporate', category: 'minimal' },
  { name: 'swiss', displayName: 'Swiss', category: 'minimal' },
  { name: 'brutalism', displayName: 'Brutalism', category: 'minimal' },
  
  // Hand-drawn & Organic
  { name: 'paper', displayName: 'Paper', category: 'organic' },
  { name: 'doodle', displayName: 'Doodle', category: 'organic' },
  { name: 'organic', displayName: 'Organic', category: 'organic' },
  { name: 'earthy', displayName: 'Earthy', category: 'organic' },
  
  // Special & Popular
  { name: 'memphis', displayName: 'Memphis', category: 'special' },
  { name: 'bauhaus', displayName: 'Bauhaus', category: 'special' },
  { name: 'steampunk', displayName: 'Steampunk', category: 'special' },
  { name: 'y2k', displayName: 'Y2K', category: 'special' },
  
  // Other
  { name: 'terminal', displayName: 'Terminal', category: 'other' },
  { name: 'hud', displayName: 'HUD', category: 'other' },
  { name: 'scifi', displayName: 'Sci-Fi', category: 'other' },
  { name: 'luxury', displayName: 'Luxury', category: 'other' },
  { name: 'aurora', displayName: 'Aurora', category: 'nature' },
  { name: 'desert', displayName: 'Desert', category: 'nature' },
  { name: 'forest', displayName: 'Forest', category: 'nature' },
  { name: 'ocean', displayName: 'Ocean', category: 'nature' },
  { name: 'dark', displayName: 'Dark', category: 'basic' },
  { name: 'sunset', displayName: 'Sunset', category: 'nature' },
  { name: 'rose', displayName: 'Rose', category: 'basic' },
  { name: 'pastel', displayName: 'Pastel', category: 'basic' },
  { name: 'midnight', displayName: 'Midnight', category: 'basic' },
  { name: 'monochrome', displayName: 'Monochrome', category: 'basic' },
  { name: 'gradient', displayName: 'Gradient', category: 'basic' },
];

// تبدیل نام به PascalCase
function toPascalCase(str) {
  return str
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join('');
}

// تبدیل نام به kebab-case
function toKebabCase(str) {
  return str.toLowerCase().replace(/\s+/g, '-');
}

// Template برای TypeScript Component
function generateComponentTS(theme) {
  const className = `${toPascalCase(theme.name)}DatePickerComponent`;
  const selector = `jalali-${theme.name}-date-picker`;
  
  return `import { Component, ViewEncapsulation, Input, Output, EventEmitter, forwardRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NG_VALUE_ACCESSOR } from '@angular/forms';
import { JalaliDatePickerComponent } from '../../components/date-picker/jalali-date-picker.component';

/**
 * ${theme.displayName} Date Picker
 * کامپوننت مستقل با تم ${theme.displayName}
 */
@Component({
  selector: '${selector}',
  standalone: true,
  imports: [CommonModule, FormsModule, JalaliDatePickerComponent],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ${className}),
      multi: true,
    },
  ],
  template: \`
    <jalali-date-picker 
      class="${theme.name}-theme"
      [selectedDate]="selectedDate"
      [selectionMode]="selectionMode"
      [minDate]="minDate"
      [maxDate]="maxDate"
      (dateSelect)="dateSelect.emit($event)"
      (rangeSelect)="rangeSelect.emit($event)"
      (multipleSelect)="multipleSelect.emit($event)">
    </jalali-date-picker>
  \`,
  styleUrls: ['./${theme.name}-date-picker.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class ${className} {
  @Input() selectedDate: Date;
  @Input() selectionMode: 'single' | 'range' | 'multiple' = 'single';
  @Input() minDate: Date | null = null;
  @Input() maxDate: Date | null = null;
  
  @Output() dateSelect = new EventEmitter<Date>();
  @Output() rangeSelect = new EventEmitter<any>();
  @Output() multipleSelect = new EventEmitter<Date[]>();
}
`;
}

// Template برای SCSS
function generateComponentSCSS(theme) {
  return `/**
 * ${theme.displayName} Theme - Scoped Styles
 * استایل‌های مستقل و کپسوله شده
 */

/* Import Base Styles */
@import '../../themes/base';

/* Import Theme Styles */
@import '../../themes/${theme.name}-theme';

/* Additional ${theme.displayName} Specific Styles */
.jalali-date-picker.${theme.name}-theme {
  /* Custom overrides here */
}
`;
}

// ایجاد فولدر و فایل‌ها
function generateThemedComponent(theme) {
  const basePath = path.join(__dirname, 'projects', 'jalali-date-picker', 'src', 'lib', 'themed-pickers', theme.name);
  
  // ایجاد فولدر
  if (!fs.existsSync(basePath)) {
    fs.mkdirSync(basePath, { recursive: true });
  }
  
  // ایجاد فایل TypeScript
  const tsPath = path.join(basePath, `${theme.name}-date-picker.component.ts`);
  fs.writeFileSync(tsPath, generateComponentTS(theme));
  
  // ایجاد فایل SCSS
  const scssPath = path.join(basePath, `${theme.name}-date-picker.component.scss`);
  fs.writeFileSync(scssPath, generateComponentSCSS(theme));
  
  console.log(`✅ Generated: ${theme.name}-date-picker`);
}

// ایجاد index.ts برای export همه
function generateIndexFile() {
  const imports = themes.map(theme => {
    const className = `${toPascalCase(theme.name)}DatePickerComponent`;
    return `export { ${className} } from './${theme.name}/${theme.name}-date-picker.component';`;
  }).join('\n');
  
  const indexPath = path.join(__dirname, 'projects', 'jalali-date-picker', 'src', 'lib', 'themed-pickers', 'index.ts');
  fs.writeFileSync(indexPath, `/**
 * Themed Date Picker Components
 * کامپوننت‌های تم‌دار - هر تم یک کامپوننت مستقل
 */

${imports}
`);
  
  console.log('✅ Generated: index.ts');
}

// ایجاد README
function generateReadme() {
  const componentList = themes.map(theme => {
    const selector = `jalali-${theme.name}-date-picker`;
    return `- \`<${selector}>\` - ${theme.displayName}`;
  }).join('\n');
  
  const readmePath = path.join(__dirname, 'projects', 'jalali-date-picker', 'src', 'lib', 'themed-pickers', 'README.md');
  fs.writeFileSync(readmePath, `# Themed Date Picker Components

## استفاده

هر تم یک کامپوننت مستقل است:

\`\`\`typescript
import { MaterialDatePickerComponent } from 'jalali-date-picker/themed-pickers';

@Component({
  imports: [MaterialDatePickerComponent],
  template: '<jalali-material-date-picker [(ngModel)]="date"></jalali-material-date-picker>'
})
\`\`\`

## مزایا

- ✅ **Encapsulation کامل** - هر تم استایل مستقل خودش را دارد
- ✅ **Tree-shaking** - فقط تم‌های استفاده شده load می‌شوند
- ✅ **No conflicts** - هیچ تداخل استایلی نیست
- ✅ **Lazy loading** - تم‌ها به صورت lazy load می‌شوند

## لیست کامپوننت‌ها

${componentList}

## نحوه استفاده

### روش 1: Import مستقیم
\`\`\`typescript
import { MaterialDatePickerComponent } from 'jalali-date-picker/themed-pickers';

@Component({
  standalone: true,
  imports: [MaterialDatePickerComponent],
  template: '<jalali-material-date-picker [(ngModel)]="date"></jalali-material-date-picker>'
})
\`\`\`

### روش 2: Lazy Loading
\`\`\`typescript
const routes: Routes = [
  {
    path: 'material',
    loadComponent: () => import('jalali-date-picker/themed-pickers').then(m => m.MaterialDatePickerComponent)
  }
];
\`\`\`

### روش 3: Dynamic Import
\`\`\`typescript
async loadTheme(themeName: string) {
  const module = await import(\`jalali-date-picker/themed-pickers\`);
  const componentClass = module[\`\${themeName}DatePickerComponent\`];
  // Use componentClass
}
\`\`\`
`);
  
  console.log('✅ Generated: README.md');
}

// اجرای اسکریپت
console.log('🚀 Generating themed components...\n');

themes.forEach(theme => {
  generateThemedComponent(theme);
});

generateIndexFile();
generateReadme();

console.log('\n✅ All themed components generated successfully!');
console.log(`📦 Total: ${themes.length} components`);
