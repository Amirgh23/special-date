#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const themedPickersDir = path.join(__dirname, 'projects/jalali-date-picker/src/lib/themed-pickers');
const themesDir = path.join(__dirname, 'projects/jalali-date-picker/src/lib/themes');

// List of all 48 themes
const themes = [
  'material', 'material-you', 'fluent', 'hig', 'neumorphism', 'glassmorphism', 'claymorphism',
  'neon', 'synthwave', 'cyberpunk', 'vaporwave', 'glitch', 'retrowave',
  'win95', 'retro80s', 'retro90s', 'vintage', 'artdeco', 'midcentury', 'retrofuturism',
  'minimal', 'modern', 'corporate', 'swiss', 'brutalism',
  'paper', 'doodle', 'organic', 'earthy',
  'memphis', 'bauhaus', 'steampunk', 'y2k',
  'terminal', 'hud', 'scifi', 'luxury', 'aurora', 'desert', 'forest', 'ocean', 'dark', 'sunset', 'rose', 'pastel', 'midnight', 'monochrome', 'gradient'
];

console.log('🔍 بررسی جزئیات کامپوننت‌های تم‌دار...\n');

let issues = [];
let warnings = [];

themes.forEach(theme => {
  const themePath = path.join(themedPickersDir, theme);
  const componentFile = path.join(themePath, `${theme}-date-picker.component.ts`);
  const scssFile = path.join(themePath, `${theme}-date-picker.component.scss`);
  const themeScssFile = path.join(themesDir, `${theme}-theme.scss`);

  console.log(`\n📋 بررسی ${theme}:`);

  // Read component file
  const componentContent = fs.readFileSync(componentFile, 'utf8');
  
  // Check 1: Selector format
  const selectorMatch = componentContent.match(/selector:\s*['"`]([^'"`]+)['"`]/);
  if (selectorMatch) {
    const selector = selectorMatch[1];
    const expectedSelector = `jalali-${theme}-date-picker`;
    if (selector === expectedSelector) {
      console.log(`  ✅ Selector: ${selector}`);
    } else {
      issues.push(`❌ ${theme}: Selector غلط است. انتظار: ${expectedSelector}, واقعی: ${selector}`);
      console.log(`  ❌ Selector: ${selector} (انتظار: ${expectedSelector})`);
    }
  } else {
    issues.push(`❌ ${theme}: Selector پیدا نشد`);
    console.log(`  ❌ Selector: پیدا نشد`);
  }

  // Check 2: Template
  if (componentContent.includes('templateUrl:')) {
    console.log(`  ✅ Template: templateUrl استفاده شده`);
  } else if (componentContent.includes('template:')) {
    console.log(`  ✅ Template: inline template استفاده شده`);
  } else {
    issues.push(`❌ ${theme}: Template پیدا نشد`);
    console.log(`  ❌ Template: پیدا نشد`);
  }

  // Check 3: Styles
  if (componentContent.includes('styleUrls:')) {
    console.log(`  ✅ Styles: styleUrls استفاده شده`);
  } else if (componentContent.includes('styles:')) {
    console.log(`  ✅ Styles: inline styles استفاده شده`);
  } else {
    warnings.push(`⚠️  ${theme}: Styles پیدا نشد`);
    console.log(`  ⚠️  Styles: پیدا نشد`);
  }

  // Check 4: ViewEncapsulation
  if (componentContent.includes('encapsulation: ViewEncapsulation.ShadowDom')) {
    console.log(`  ✅ Encapsulation: ShadowDom`);
  } else if (componentContent.includes('encapsulation: ViewEncapsulation.Emulated')) {
    console.log(`  ✅ Encapsulation: Emulated`);
  } else if (componentContent.includes('encapsulation: ViewEncapsulation.None')) {
    console.log(`  ⚠️  Encapsulation: None (ممکن است تداخل استایل ایجاد کند)`);
    warnings.push(`⚠️  ${theme}: ViewEncapsulation.None استفاده شده است`);
  } else {
    console.log(`  ⚠️  Encapsulation: تعریف نشده (پیش‌فرض: Emulated)`);
  }

  // Check 5: SCSS file
  if (fs.existsSync(scssFile)) {
    const scssContent = fs.readFileSync(scssFile, 'utf8');
    if (scssContent.includes('@import')) {
      console.log(`  ✅ SCSS: import‌های موجود`);
    } else {
      warnings.push(`⚠️  ${theme}: SCSS فایل خالی یا بدون import است`);
      console.log(`  ⚠️  SCSS: خالی یا بدون import`);
    }
  } else {
    issues.push(`❌ ${theme}: SCSS فایل وجود ندارد`);
    console.log(`  ❌ SCSS: وجود ندارد`);
  }

  // Check 6: Theme SCSS file
  if (fs.existsSync(themeScssFile)) {
    const themeScssContent = fs.readFileSync(themeScssFile, 'utf8');
    if (themeScssContent.length > 100) {
      console.log(`  ✅ Theme SCSS: موجود و کامل`);
    } else {
      warnings.push(`⚠️  ${theme}: Theme SCSS فایل خیلی کوچک است`);
      console.log(`  ⚠️  Theme SCSS: خیلی کوچک`);
    }
  } else {
    warnings.push(`⚠️  ${theme}: Theme SCSS فایل وجود ندارد`);
    console.log(`  ⚠️  Theme SCSS: وجود ندارد`);
  }

  // Check 7: Component class
  const classMatch = componentContent.match(/export\s+class\s+(\w+)/);
  if (classMatch) {
    const className = classMatch[1];
    const expectedClassName = theme.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join('') + 'DatePickerComponent';
    if (className === expectedClassName) {
      console.log(`  ✅ Class: ${className}`);
    } else {
      warnings.push(`⚠️  ${theme}: Class نام غلط است. انتظار: ${expectedClassName}, واقعی: ${className}`);
      console.log(`  ⚠️  Class: ${className} (انتظار: ${expectedClassName})`);
    }
  } else {
    issues.push(`❌ ${theme}: Class پیدا نشد`);
    console.log(`  ❌ Class: پیدا نشد`);
  }

  // Check 8: Standalone component
  if (componentContent.includes('standalone: true')) {
    console.log(`  ✅ Standalone: true`);
  } else {
    warnings.push(`⚠️  ${theme}: Standalone تعریف نشده`);
    console.log(`  ⚠️  Standalone: تعریف نشده`);
  }

  // Check 9: Imports
  if (componentContent.includes('imports:')) {
    console.log(`  ✅ Imports: موجود`);
  } else {
    warnings.push(`⚠️  ${theme}: Imports تعریف نشده`);
    console.log(`  ⚠️  Imports: تعریف نشده`);
  }
});

console.log(`\n${'='.repeat(70)}`);
console.log(`\n📊 خلاصه بررسی:`);
console.log(`✅ کامپوننت‌های بررسی شده: ${themes.length}`);
console.log(`❌ مشکلات: ${issues.length}`);
console.log(`⚠️  هشدارها: ${warnings.length}`);

if (issues.length > 0) {
  console.log(`\n❌ مشکلات جدی:\n`);
  issues.forEach(issue => console.log(`  ${issue}`));
}

if (warnings.length > 0) {
  console.log(`\n⚠️  هشدارها:\n`);
  warnings.forEach(warning => console.log(`  ${warning}`));
}

if (issues.length === 0 && warnings.length === 0) {
  console.log(`\n🎉 تمام کامپوننت‌ها بدون مشکل و هشدار هستند!`);
}

console.log(`\n${'='.repeat(70)}\n`);

process.exit(issues.length > 0 ? 1 : 0);
