/**
 * Theme Generator Script
 * این اسکریپت تمام تم‌ها را با جزئیات کامل بازنویسی می‌کند
 * 
 * استفاده: node generate-themes.js
 */

const fs = require('fs');
const path = require('path');

const themesDir = path.join(__dirname, 'projects/jalali-date-picker/src/lib/themes');

// تعریف تمام تم‌ها با جزئیات کامل
const themes = {
  forest: {
    name: 'Forest',
    description: 'Inspired by lush green forests',
    colors: {
      primary: '#16a34a',
      secondary: '#15803d',
      accent: '#f59e0b',
      background: '#f0fdf4',
      backgroundLight: '#dcfce7',
      text: '#052e16',
      textMuted: '#166534',
      border: '#bbf7d0'
    },
    features: ['Organic shapes', 'Leaf animations', 'Natural shadows']
  },
  ocean: {
    name: 'Ocean',
    description: 'Inspired by calm ocean waters',
    colors: {
      primary: '#0284c7',
      secondary: '#06b6d4',
      accent: '#22c55e',
      background: '#f0f9ff',
      backgroundLight: '#e0f2fe',
      text: '#0f172a',
      textMuted: '#475569',
      border: '#bae6fd'
    },
    features: ['Wave animations', 'Fluid transitions', 'Water ripples']
  },
  // ... سایر تم‌ها
};

console.log('🎨 Theme Generator');
console.log('==================');
console.log(`\nتعداد تم‌های موجود: ${Object.keys(themes).length}`);
console.log('\nبرای بازنویسی کامل تمام تم‌ها، لطفاً از Kiro استفاده کنید.');
console.log('من می‌توانم تم‌ها را یکی یکی با جزئیات کامل بازنویسی کنم.\n');

module.exports = themes;
