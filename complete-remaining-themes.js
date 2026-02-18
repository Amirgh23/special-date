/**
 * Complete Remaining Themes Script
 * این اسکریپت تمام تم‌های باقیمانده را با جزئیات کامل تولید می‌کند
 */

const fs = require('fs');
const path = require('path');

const themesDir = path.join(__dirname, 'projects/jalali-date-picker/src/lib/themes');

// تم‌های باقیمانده که نیاز به تکمیل دارند
const remainingThemes = {
  'glitch': {
    template: 'glitch-art',
    colors: {
      primary: '#ff0000',
      secondary: '#00ff00',
      accent: '#0000ff',
      background: '#000000',
      text: '#ffffff'
    },
    features: ['RGB shift', 'Distortion', 'Scan lines', 'Digital corruption']
  },
  
  'retrowave': {
    template: 'neon-retro',
    colors: {
      primary: '#ff00ff',
      secondary: '#00ffff',
      accent: '#ffff00',
      background: '#1a0033',
      text: '#ff00ff'
    },
    features: ['Colorful neon', 'Grid backgrounds', 'Sunset gradients', '80s vibes']
  },
  
  'retro80s': {
    template: 'pixel-arcade',
    colors: {
      primary: '#ff6b35',
      secondary: '#f7931e',
      accent: '#c1292e',
      background: '#235789',
      text: '#fdfffc'
    },
    features: ['Pixel fonts', 'Bright colors', 'Geometric shapes', 'Arcade style']
  },
  
  'retro90s': {
    template: 'grunge-web',
    colors: {
      primary: '#ff006e',
      secondary: '#8338ec',
      accent: '#3a86ff',
      background: '#ffbe0b',
      text: '#000000'
    },
    features: ['Contrasting colors', 'Grunge textures', 'Bold typography', 'Web 1.0']
  },
  
  'vintage': {
    template: 'sepia-paper',
    colors: {
      primary: '#8b4513',
      secondary: '#d2691e',
      accent: '#daa520',
      background: '#f5deb3',
      text: '#3e2723'
    },
    features: ['Brown/yellow', 'Old photos', 'Paper texture', 'Sepia tones']
  },
  
  'artdeco': {
    template: 'gold-geometric',
    colors: {
      primary: '#d4af37',
      secondary: '#000000',
      accent: '#c0c0c0',
      background: '#1a1a1a',
      text: '#d4af37'
    },
    features: ['Geometric & gold', 'Luxury feel', 'Bold lines', '1920s']
  },
  
  'midcentury': {
    template: 'retro-organic',
    colors: {
      primary: '#e63946',
      secondary: '#f1faee',
      accent: '#a8dadc',
      background: '#457b9d',
      text: '#1d3557'
    },
    features: ['50s/60s', 'Organic shapes', 'Bold colors', 'Clean lines']
  },
  
  'retrofuturism': {
    template: 'space-age',
    colors: {
      primary: '#00d9ff',
      secondary: '#ff6b9d',
      accent: '#c0ff00',
      background: '#1a1a2e',
      text: '#eaeaea'
    },
    features: ['Space age', 'Chrome effects', 'Optimistic future', 'Vintage sci-fi']
  },
  
  'corporate': {
    template: 'business-professional',
    colors: {
      primary: '#0066cc',
      secondary: '#003d7a',
      accent: '#00a3e0',
      background: '#ffffff',
      text: '#333333'
    },
    features: ['Formal & professional', 'Blue/white', 'Trust-building', 'Business']
  },
  
  'swiss': {
    template: 'grid-helvetica',
    colors: {
      primary: '#ff0000',
      secondary: '#000000',
      accent: '#ffffff',
      background: '#ffffff',
      text: '#000000'
    },
    features: ['Very organized', 'Grid-based', 'Sans-Serif', 'Mathematical precision']
  },
  
  'brutalism': {
    template: 'raw-anti-design',
    colors: {
      primary: '#ff0000',
      secondary: '#00ff00',
      accent: '#0000ff',
      background: '#ffffff',
      text: '#000000'
    },
    features: ['Intentionally raw', 'Harsh colors', 'System fonts', 'Anti-design']
  },
  
  'doodle': {
    template: 'hand-drawn-sketch',
    colors: {
      primary: '#ff6b6b',
      secondary: '#4ecdc4',
      accent: '#ffe66d',
      background: '#ffffff',
      text: '#2d3436'
    },
    features: ['Hand-drawn', 'Imperfect lines', 'Playful', 'Sketch style']
  },
  
  'organic': {
    template: 'blob-fluid',
    colors: {
      primary: '#06d6a0',
      secondary: '#118ab2',
      accent: '#ef476f',
      background: '#ffd166',
      text: '#073b4c'
    },
    features: ['Irregular shapes', 'Ink blots', 'Fluid forms', 'Nature-inspired']
  },
  
  'earthy': {
    template: 'natural-eco',
    colors: {
      primary: '#6a994e',
      secondary: '#a7c957',
      accent: '#f2e8cf',
      background: '#bc4749',
      text: '#386641'
    },
    features: ['Earthy colors', 'Green & brown', 'Nature feel', 'Eco-friendly']
  },
  
  'memphis': {
    template: '80s-postmodern',
    colors: {
      primary: '#ff6b9d',
      secondary: '#c06c84',
      accent: '#f67280',
      background: '#355c7d',
      text: '#f8b195'
    },
    features: ['80s style', 'Dots & lines', 'Geometric & colorful', 'Playful patterns']
  },
  
  'bauhaus': {
    template: 'modernist-functional',
    colors: {
      primary: '#ff0000',
      secondary: '#ffff00',
      accent: '#0000ff',
      background: '#ffffff',
      text: '#000000'
    },
    features: ['Art + industry', 'Primary colors', 'Simple geometric', 'Modernist']
  },
  
  'steampunk': {
    template: 'victorian-industrial',
    colors: {
      primary: '#8b4513',
      secondary: '#cd7f32',
      accent: '#daa520',
      background: '#2f1b0c',
      text: '#f5deb3'
    },
    features: ['Victorian + steam', 'Gears', 'Copper & brown', 'Industrial']
  }
};

console.log('🚀 Starting Complete Theme Generation...\n');
console.log(`Total themes to complete: ${Object.keys(remainingThemes).length}\n`);

let completed = 0;
let failed = 0;

Object.entries(remainingThemes).forEach(([themeName, themeData]) => {
  const fileName = `${themeName}-theme.scss`;
  const filePath = path.join(themesDir, fileName);
  
  console.log(`Processing: ${fileName}...`);
  
  try {
    const content = generateCompleteTheme(themeName, themeData);
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`✅ Completed: ${fileName}`);
    completed++;
  } catch (error) {
    console.error(`❌ Failed: ${fileName} - ${error.message}`);
    failed++;
  }
});

console.log(`\n📊 Summary:`);
console.log(`✅ Completed: ${completed}`);
console.log(`❌ Failed: ${failed}`);
console.log(`📁 Total: ${completed + failed}`);

function generateCompleteTheme(name, data) {
  const className = `${name}-theme`;
  
  return `/**
 * ${name.toUpperCase()} Theme
 * Features: ${data.features.join(', ')}
 */

.${className} {
  /* Color Variables */
  --primary-color: ${data.colors.primary};
  --secondary-color: ${data.colors.secondary};
  --accent-color: ${data.colors.accent};
  --background-color: ${data.colors.background};
  --text-color: ${data.colors.text};
  --text-muted: ${adjustColor(data.colors.text, 0.6)};
  --border-color: ${adjustColor(data.colors.primary, 0.3)};
  
  font-family: ${getFontFamily(data.template)};
  background: var(--background-color);
  color: var(--text-color);
}

/* Input Field */
.${className} .date-input {
  background: ${getInputBackground(data)} !important;
  border: 2px solid var(--border-color) !important;
  border-radius: ${getBorderRadius(data.template)} !important;
  padding: 12px 16px !important;
  font-size: 15px !important;
  font-weight: ${getFontWeight(data.template)} !important;
  color: var(--text-color) !important;
  ${getSpecialEffect(data.template, 'input')}
  transition: all 0.3s ease !important;
  
  &:hover {
    border-color: var(--primary-color) !important;
    ${getHoverEffect(data.template)}
  }
  
  &:focus {
    border-color: var(--accent-color) !important;
    box-shadow: 0 0 0 3px ${adjustColor(data.colors.primary, 0.2)} !important;
    outline: none !important;
  }
}

/* Buttons */
.${className} .date-input-btn,
.${className} .theme-btn,
.${className} .nav-btn {
  background: var(--primary-color) !important;
  border: ${getBorder(data.template)} !important;
  border-radius: ${getBorderRadius(data.template)} !important;
  padding: 10px 18px !important;
  font-size: 14px !important;
  font-weight: ${getFontWeight(data.template)} !important;
  color: ${getButtonTextColor(data)} !important;
  ${getSpecialEffect(data.template, 'button')}
  transition: all 0.2s ease !important;
  cursor: pointer;
  
  &:hover {
    background: var(--secondary-color) !important;
    ${getHoverEffect(data.template)}
    transform: translateY(-2px);
  }
  
  &:active {
    transform: translateY(0);
  }
}

/* Today Button */
.${className} .today-btn {
  background: linear-gradient(135deg, var(--primary-color), var(--secondary-color)) !important;
  border: none !important;
  border-radius: ${getBorderRadius(data.template)} !important;
  padding: 12px 24px !important;
  font-size: 15px !important;
  font-weight: 700 !important;
  color: ${getButtonTextColor(data)} !important;
  ${getSpecialEffect(data.template, 'today')}
  transition: all 0.3s ease !important;
  
  &:hover {
    transform: translateY(-3px) scale(1.05);
    ${getHoverEffect(data.template)}
  }
}

/* Calendar Container */
.${className} .calendar-container {
  background: ${getContainerBackground(data)} !important;
  border: ${getContainerBorder(data.template)} !important;
  border-radius: ${getContainerRadius(data.template)} !important;
  ${getSpecialEffect(data.template, 'container')}
  padding: 20px !important;
}

/* Calendar Days */
.${className} .calendar-day {
  background: ${getDayBackground(data)} !important;
  border: 1px solid var(--border-color) !important;
  border-radius: ${getDayRadius(data.template)} !important;
  padding: 10px !important;
  font-size: 14px !important;
  font-weight: ${getFontWeight(data.template)} !important;
  color: var(--text-color) !important;
  ${getSpecialEffect(data.template, 'day')}
  transition: all 0.2s ease !important;
  cursor: pointer;
  
  &:hover {
    background: var(--primary-color) !important;
    color: ${getButtonTextColor(data)} !important;
    ${getHoverEffect(data.template)}
    transform: scale(1.1);
  }
  
  &.selected {
    background: var(--accent-color) !important;
    color: ${getButtonTextColor(data)} !important;
    font-weight: 700 !important;
    ${getSpecialEffect(data.template, 'selected')}
  }
  
  &.today {
    border: 2px solid var(--primary-color) !important;
    font-weight: 700 !important;
  }
  
  &.disabled {
    opacity: 0.4;
    cursor: not-allowed;
    
    &:hover {
      transform: none;
      background: ${getDayBackground(data)} !important;
    }
  }
}

/* Weekday Headers */
.${className} .calendar-weekday {
  font-size: 12px !important;
  font-weight: 700 !important;
  color: var(--text-muted) !important;
  text-transform: uppercase;
  letter-spacing: 1px;
  padding: 8px !important;
}

/* Month/Year Selector */
.${className} .month-year-selector {
  background: var(--primary-color) !important;
  border: none !important;
  border-radius: ${getBorderRadius(data.template)} !important;
  padding: 10px 16px !important;
  font-size: 16px !important;
  font-weight: 700 !important;
  color: ${getButtonTextColor(data)} !important;
  transition: all 0.2s ease !important;
  
  &:hover {
    background: var(--secondary-color) !important;
  }
}

/* Popup Animation */
.${className} .calendar-popup {
  animation: ${name}-appear 0.3s ease;
}

@keyframes ${name}-appear {
  from {
    opacity: 0;
    transform: ${getAnimationTransform(data.template)};
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

/* Accessibility */
.${className} *:focus-visible {
  outline: 2px solid var(--primary-color);
  outline-offset: 2px;
}
`;
}

// Helper functions
function adjustColor(color, opacity) {
  return `${color}${Math.round(opacity * 255).toString(16).padStart(2, '0')}`;
}

function getFontFamily(template) {
  const fonts = {
    'glitch-art': "'Courier New', monospace",
    'neon-retro': "'Orbitron', sans-serif",
    'pixel-arcade': "'Press Start 2P', monospace",
    'grunge-web': "'Impact', sans-serif",
    'sepia-paper': "'Georgia', serif",
    'gold-geometric': "'Playfair Display', serif",
    'retro-organic': "'Century Gothic', sans-serif",
    'space-age': "'Exo 2', sans-serif",
    'business-professional': "'Arial', sans-serif",
    'grid-helvetica': "'Helvetica', sans-serif",
    'raw-anti-design': "system-ui, sans-serif",
    'hand-drawn-sketch': "'Indie Flower', cursive",
    'blob-fluid': "'Quicksand', sans-serif",
    'natural-eco': "'Lora', serif",
    '80s-postmodern': "'Futura', sans-serif",
    'modernist-functional': "'Helvetica', sans-serif",
    'victorian-industrial': "'Cinzel', serif"
  };
  return fonts[template] || "'Inter', sans-serif";
}

function getBorderRadius(template) {
  const radii = {
    'glitch-art': '0',
    'pixel-arcade': '0',
    'raw-anti-design': '0',
    'grid-helvetica': '2px',
    'gold-geometric': '4px',
    'business-professional': '8px',
    'hand-drawn-sketch': '12px',
    'blob-fluid': '24px'
  };
  return radii[template] || '8px';
}

function getFontWeight(template) {
  return template.includes('bold') || template.includes('geometric') ? '700' : '500';
}

function getInputBackground(data) {
  return data.colors.background === '#000000' ? 
    'rgba(255, 255, 255, 0.1)' : 
    'rgba(255, 255, 255, 0.9)';
}

function getContainerBackground(data) {
  return data.colors.background === '#000000' ?
    'rgba(0, 0, 0, 0.9)' :
    'rgba(255, 255, 255, 0.95)';
}

function getDayBackground(data) {
  return data.colors.background === '#000000' ?
    'rgba(255, 255, 255, 0.05)' :
    'rgba(0, 0, 0, 0.03)';
}

function getButtonTextColor(data) {
  return data.colors.background === '#000000' ? '#000000' : '#ffffff';
}

function getBorder(template) {
  return template === 'raw-anti-design' ? '2px solid #000000' : 'none';
}

function getContainerBorder(template) {
  return template.includes('grid') || template === 'raw-anti-design' ?
    '2px solid var(--primary-color)' :
    '1px solid var(--border-color)';
}

function getContainerRadius(template) {
  return template === 'blob-fluid' ? '32px' : getBorderRadius(template);
}

function getDayRadius(template) {
  return template === 'blob-fluid' ? '50%' : getBorderRadius(template);
}

function getSpecialEffect(template, element) {
  const effects = {
    'glitch-art': 'text-shadow: 2px 0 #ff0000, -2px 0 #00ff00;',
    'neon-retro': 'box-shadow: 0 0 20px var(--primary-color);',
    'gold-geometric': 'box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.3);',
    'victorian-industrial': 'box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.3);'
  };
  return effects[template] || '';
}

function getHoverEffect(template) {
  const effects = {
    'glitch-art': 'animation: glitch 0.3s;',
    'neon-retro': 'box-shadow: 0 0 30px var(--primary-color);',
    'hand-drawn-sketch': 'transform: rotate(-2deg);'
  };
  return effects[template] || '';
}

function getAnimationTransform(template) {
  const transforms = {
    'glitch-art': 'translateX(-20px)',
    'pixel-arcade': 'scale(0.8)',
    'blob-fluid': 'scale(0.9) rotate(5deg)',
    'hand-drawn-sketch': 'translateY(20px) rotate(-5deg)'
  };
  return transforms[template] || 'translateY(-20px) scale(0.95)';
}

module.exports = remainingThemes;
