#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const themedPickersDir = path.join(__dirname, 'projects/jalali-date-picker/src/lib/themed-pickers');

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

console.log('🔍 بررسی تمام کامپوننت‌های تم‌دار...\n');

let issues = [];
let successCount = 0;

themes.forEach(theme => {
  const themePath = path.join(themedPickersDir, theme);
  
  // Check if directory exists
  if (!fs.existsSync(themePath)) {
    issues.push(`❌ فولدر ${theme} وجود ندارد`);
    return;
  }

  // Check for component file
  const componentFile = path.join(themePath, `${theme}-date-picker.component.ts`);
  if (!fs.existsSync(componentFile)) {
    issues.push(`❌ فایل کامپوننت برای ${theme} وجود ندارد`);
    return;
  }

  // Check for SCSS file
  const scssFile = path.join(themePath, `${theme}-date-picker.component.scss`);
  if (!fs.existsSync(scssFile)) {
    issues.push(`❌ فایل SCSS برای ${theme} وجود ندارد`);
    return;
  }

  // Check for theme SCSS file
  const themeScssFile = path.join(__dirname, `projects/jalali-date-picker/src/lib/themes/${theme}-theme.scss`);
  if (!fs.existsSync(themeScssFile)) {
    issues.push(`⚠️  فایل تم SCSS برای ${theme} وجود ندارد`);
  }

  // Read component file and check for issues
  const componentContent = fs.readFileSync(componentFile, 'utf8');
  
  // Check for selector
  if (!componentContent.includes('selector:')) {
    issues.push(`❌ selector تعریف نشده برای ${theme}`);
  }

  // Check for template
  if (!componentContent.includes('template:') && !componentContent.includes('templateUrl:')) {
    issues.push(`❌ template تعریف نشده برای ${theme}`);
  }

  // Check for styles
  if (!componentContent.includes('styles:') && !componentContent.includes('styleUrls:')) {
    issues.push(`⚠️  styles تعریف نشده برای ${theme}`);
  }

  // Check for ViewEncapsulation
  if (!componentContent.includes('ViewEncapsulation')) {
    issues.push(`⚠️  ViewEncapsulation تعریف نشده برای ${theme}`);
  }

  successCount++;
  console.log(`✅ ${theme}`);
});

console.log(`\n${'='.repeat(60)}`);
console.log(`\n📊 نتایج بررسی:`);
console.log(`✅ کامپوننت‌های موفق: ${successCount}/${themes.length}`);

if (issues.length > 0) {
  console.log(`\n⚠️  مشکلات شناسایی شده:\n`);
  issues.forEach(issue => console.log(`  ${issue}`));
} else {
  console.log(`\n🎉 تمام کامپوننت‌ها بدون مشکل هستند!`);
}

console.log(`\n${'='.repeat(60)}\n`);

// Check index.ts exports
console.log('🔍 بررسی فایل index.ts...\n');
const indexFile = path.join(themedPickersDir, 'index.ts');
if (fs.existsSync(indexFile)) {
  const indexContent = fs.readFileSync(indexFile, 'utf8');
  let exportCount = 0;
  themes.forEach(theme => {
    const componentName = theme.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join('') + 'DatePickerComponent';
    if (indexContent.includes(`export { ${componentName} }`)) {
      exportCount++;
    } else {
      console.log(`⚠️  ${componentName} در index.ts export نشده است`);
    }
  });
  console.log(`\n✅ تعداد export‌های موفق: ${exportCount}/${themes.length}\n`);
} else {
  console.log(`❌ فایل index.ts وجود ندارد\n`);
}

process.exit(issues.length > 0 ? 1 : 0);
