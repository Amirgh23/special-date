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

console.log('🔧 تصحیح تمام کامپوننت‌های تم‌دار...\n');

let fixedCount = 0;
let issues = [];

themes.forEach(theme => {
  const themePath = path.join(themedPickersDir, theme);
  const componentFile = path.join(themePath, `${theme}-date-picker.component.ts`);
  const scssFile = path.join(themePath, `${theme}-date-picker.component.scss`);
  const themeScssFile = path.join(themesDir, `${theme}-theme.scss`);

  // Read component file
  let componentContent = fs.readFileSync(componentFile, 'utf8');
  let modified = false;

  // Fix 1: Ensure ViewEncapsulation.ShadowDom
  if (!componentContent.includes('encapsulation: ViewEncapsulation.ShadowDom')) {
    if (componentContent.includes('encapsulation: ViewEncapsulation.None')) {
      componentContent = componentContent.replace(
        'encapsulation: ViewEncapsulation.None',
        'encapsulation: ViewEncapsulation.ShadowDom'
      );
      modified = true;
      console.log(`✅ ${theme}: تصحیح ViewEncapsulation`);
    } else if (!componentContent.includes('encapsulation:')) {
      // Add ViewEncapsulation if missing
      componentContent = componentContent.replace(
        '@Component({',
        `@Component({\n  encapsulation: ViewEncapsulation.ShadowDom,`
      );
      modified = true;
      console.log(`✅ ${theme}: اضافه کردن ViewEncapsulation`);
    }
  }

  // Fix 2: Ensure proper imports
  if (!componentContent.includes('ViewEncapsulation')) {
    const importMatch = componentContent.match(/import\s*{\s*Component\s*}\s*from\s*['"]@angular\/core['"]/);
    if (importMatch) {
      componentContent = componentContent.replace(
        /import\s*{\s*Component\s*}\s*from\s*['"]@angular\/core['"]/,
        `import { Component, ViewEncapsulation } from '@angular/core'`
      );
      modified = true;
      console.log(`✅ ${theme}: اضافه کردن ViewEncapsulation import`);
    }
  }

  // Fix 3: Ensure standalone: true
  if (!componentContent.includes('standalone: true')) {
    componentContent = componentContent.replace(
      '@Component({',
      `@Component({\n  standalone: true,`
    );
    modified = true;
    console.log(`✅ ${theme}: اضافه کردن standalone: true`);
  }

  // Fix 4: Ensure proper selector format
  const selectorMatch = componentContent.match(/selector:\s*['"`]([^'"`]+)['"`]/);
  if (selectorMatch) {
    const selector = selectorMatch[1];
    const expectedSelector = `jalali-${theme}-date-picker`;
    if (selector !== expectedSelector) {
      componentContent = componentContent.replace(
        `selector: '${selector}'`,
        `selector: '${expectedSelector}'`
      );
      modified = true;
      console.log(`✅ ${theme}: تصحیح selector`);
    }
  }

  // Fix 5: Ensure CommonModule and FormsModule in imports
  if (!componentContent.includes('CommonModule')) {
    const importsMatch = componentContent.match(/imports:\s*\[([\s\S]*?)\]/);
    if (importsMatch) {
      const importsContent = importsMatch[1];
      if (!importsContent.includes('CommonModule')) {
        componentContent = componentContent.replace(
          /imports:\s*\[/,
          `imports: [\n    CommonModule,\n    FormsModule,`
        );
        modified = true;
        console.log(`✅ ${theme}: اضافه کردن CommonModule و FormsModule`);
      }
    }
  }

  // Fix 6: Ensure proper template
  if (!componentContent.includes('template:') && !componentContent.includes('templateUrl:')) {
    issues.push(`⚠️  ${theme}: template تعریف نشده است`);
  }

  // Fix 7: Ensure proper styles
  if (!componentContent.includes('styles:') && !componentContent.includes('styleUrls:')) {
    issues.push(`⚠️  ${theme}: styles تعریف نشده است`);
  }

  // Write back if modified
  if (modified) {
    fs.writeFileSync(componentFile, componentContent, 'utf8');
    fixedCount++;
  }
});

console.log(`\n${'='.repeat(70)}`);
console.log(`\n✅ تصحیح‌های انجام شده: ${fixedCount}/${themes.length}`);

if (issues.length > 0) {
  console.log(`\n⚠️  مشکلات باقی‌مانده:\n`);
  issues.forEach(issue => console.log(`  ${issue}`));
}

console.log(`\n${'='.repeat(70)}\n`);

// Verify all components
console.log('🔍 تایید تمام کامپوننت‌ها...\n');

let verifyCount = 0;
themes.forEach(theme => {
  const themePath = path.join(themedPickersDir, theme);
  const componentFile = path.join(themePath, `${theme}-date-picker.component.ts`);
  
  if (fs.existsSync(componentFile)) {
    const content = fs.readFileSync(componentFile, 'utf8');
    
    const checks = {
      selector: content.includes(`selector: 'jalali-${theme}-date-picker'`),
      standalone: content.includes('standalone: true'),
      encapsulation: content.includes('ViewEncapsulation.ShadowDom'),
      template: content.includes('template:') || content.includes('templateUrl:'),
      styles: content.includes('styles:') || content.includes('styleUrls:'),
      imports: content.includes('imports:')
    };
    
    const allChecks = Object.values(checks).every(v => v);
    
    if (allChecks) {
      console.log(`✅ ${theme}`);
      verifyCount++;
    } else {
      console.log(`❌ ${theme}`);
      Object.entries(checks).forEach(([key, value]) => {
        if (!value) {
          console.log(`   ❌ ${key}`);
        }
      });
    }
  }
});

console.log(`\n${'='.repeat(70)}`);
console.log(`\n✅ کامپوننت‌های تایید شده: ${verifyCount}/${themes.length}`);
console.log(`\n${'='.repeat(70)}\n`);

process.exit(verifyCount === themes.length ? 0 : 1);
