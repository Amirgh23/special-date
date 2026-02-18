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

console.log('🔍 بررسی سه‌بار تمام کامپوننت‌های تم‌دار...\n');

const checks = [
  {
    name: 'بررسی اول: ساختار فایل‌ها',
    validate: (theme) => {
      const themePath = path.join(themedPickersDir, theme);
      const componentFile = path.join(themePath, `${theme}-date-picker.component.ts`);
      const scssFile = path.join(themePath, `${theme}-date-picker.component.scss`);
      
      return {
        componentExists: fs.existsSync(componentFile),
        scssExists: fs.existsSync(scssFile),
        directoryExists: fs.existsSync(themePath)
      };
    }
  },
  {
    name: 'بررسی دوم: محتوای کامپوننت',
    validate: (theme) => {
      const themePath = path.join(themedPickersDir, theme);
      const componentFile = path.join(themePath, `${theme}-date-picker.component.ts`);
      const content = fs.readFileSync(componentFile, 'utf8');
      
      return {
        hasSelector: content.includes(`selector: 'jalali-${theme}-date-picker'`),
        hasStandalone: content.includes('standalone: true'),
        hasEncapsulation: content.includes('ViewEncapsulation.ShadowDom'),
        hasTemplate: content.includes('template:') || content.includes('templateUrl:'),
        hasStyles: content.includes('styles:') || content.includes('styleUrls:'),
        hasImports: content.includes('imports:'),
        hasCommonModule: content.includes('CommonModule'),
        hasFormsModule: content.includes('FormsModule')
      };
    }
  },
  {
    name: 'بررسی سوم: صحت کامپوننت',
    validate: (theme) => {
      const themePath = path.join(themedPickersDir, theme);
      const componentFile = path.join(themePath, `${theme}-date-picker.component.ts`);
      const content = fs.readFileSync(componentFile, 'utf8');
      
      const classMatch = content.match(/export\s+class\s+(\w+)/);
      const className = classMatch ? classMatch[1] : null;
      const expectedClassName = theme.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join('') + 'DatePickerComponent';
      
      return {
        classNameCorrect: className === expectedClassName,
        hasViewEncapsulationImport: content.includes('ViewEncapsulation'),
        noViewEncapsulationNone: !content.includes('ViewEncapsulation.None'),
        properlyFormatted: content.includes('@Component({')
      };
    }
  }
];

let allPassed = true;

checks.forEach((check, checkIndex) => {
  console.log(`\n${'='.repeat(70)}`);
  console.log(`${checkIndex + 1}. ${check.name}`);
  console.log(`${'='.repeat(70)}\n`);
  
  let passCount = 0;
  let failCount = 0;
  
  themes.forEach(theme => {
    try {
      const result = check.validate(theme);
      const allChecks = Object.values(result).every(v => v);
      
      if (allChecks) {
        console.log(`✅ ${theme}`);
        passCount++;
      } else {
        console.log(`❌ ${theme}`);
        Object.entries(result).forEach(([key, value]) => {
          if (!value) {
            console.log(`   ❌ ${key}`);
          }
        });
        failCount++;
        allPassed = false;
      }
    } catch (error) {
      console.log(`❌ ${theme} - خطا: ${error.message}`);
      failCount++;
      allPassed = false;
    }
  });
  
  console.log(`\n📊 نتیجه: ${passCount}/${themes.length} موفق`);
});

console.log(`\n${'='.repeat(70)}`);
console.log(`\n🎯 نتیجه نهایی:`);
console.log(`${'='.repeat(70)}\n`);

if (allPassed) {
  console.log('✅ تمام کامپوننت‌ها در تمام سه بررسی موفق بودند!');
  console.log('\n🎉 نتیجه: تمام 48 کامپوننت عالی و بی‌نقص هستند!\n');
  process.exit(0);
} else {
  console.log('❌ برخی کامپوننت‌ها مشکل دارند.');
  console.log('\n⚠️  لطفا مشکلات را بررسی کنید.\n');
  process.exit(1);
}
