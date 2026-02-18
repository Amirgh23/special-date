/**
 * Complete Theme Generator
 * تولید تمام 30+ تم با جزئیات کامل
 */

const fs = require('fs');
const path = require('path');

const themesDir = path.join(__dirname, 'projects/jalali-date-picker/src/lib/themes');

// تعریف کامل تمام تم‌ها
const allThemes = {
  // 1. System & Material Themes
  'material-you': {
    category: 'System & Material',
    colors: {
      primary: '#6750a4',
      secondary: '#625b71',
      accent: '#7d5260',
      background: '#fffbfe',
      text: '#1c1b1f'
    },
    features: ['Dynamic colors', 'Extreme rounded corners', 'Soft shadows', 'Organic animations']
  },
  
  'hig': {
    category: 'System & Material',
    colors: {
      primary: '#007aff',
      secondary: '#5856d6',
      accent: '#ff9500',
      background: '#ffffff',
      text: '#000000'
    },
    features: ['Minimal & precise', 'Large whitespace', 'System fonts', 'Subtle animations']
  },
  
  'claymorphism': {
    category: 'System & Material',
    colors: {
      primary: '#ff6b6b',
      secondary: '#4ecdc4',
      accent: '#ffe66d',
      background: '#f7f7f7',
      text: '#2d3436'
    },
    features: ['Clay-like appearance', 'Rounded edges', 'Vibrant colors', 'Soft shadows', '3D effect']
  },
  
  // 2. Neon & Cyberpunk Themes
  'cyberpunk': {
    category: 'Neon & Cyberpunk',
    colors: {
      primary: '#00ffff',
      secondary: '#ff0055',
      accent: '#ffff00',
      background: '#0d0221',
      text: '#00ffff'
    },
    features: ['Dark futuristic', 'Blue/red neon', 'Glitch effects', 'Advanced tech', 'Urban dystopia']
  },
  
  'vaporwave': {
    category: 'Neon & Cyberpunk',
    colors: {
      primary: '#ff71ce',
      secondary: '#01cdfe',
      accent: '#05ffa1',
      background: '#b967ff',
      text: '#fffb96'
    },
    features: ['Pink/purple', 'Greek statues', 'Old computers', 'Japanese aesthetic', 'Dreamy']
  },
  
  'glitch': {
    category: 'Neon & Cyberpunk',
    colors: {
      primary: '#ff0000',
      secondary: '#00ff00',
      accent: '#0000ff',
      background: '#000000',
      text: '#ffffff'
    },
    features: ['Distortion effects', 'RGB shift', 'Scan lines', 'Digital corruption']
  },
  
  'retrowave': {
    category: 'Neon & Cyberpunk',
    colors: {
      primary: '#ff00ff',
      secondary: '#00ffff',
      accent: '#ffff00',
      background: '#1a0033',
      text: '#ff00ff'
    },
    features: ['Retro + wave', 'Colorful neon', 'Grid backgrounds', 'Sunset gradients', '80s vibes']
  },
  
  // 3. Retro & Vintage Themes
  'retro80s': {
    category: 'Retro & Vintage',
    colors: {
      primary: '#ff6b35',
      secondary: '#f7931e',
      accent: '#c1292e',
      background: '#235789',
      text: '#fdfffc'
    },
    features: ['Pixel fonts', 'Bright colors', 'Geometric shapes', 'Bold patterns', 'Arcade style']
  },
  
  'retro90s': {
    category: 'Retro & Vintage',
    colors: {
      primary: '#ff006e',
      secondary: '#8338ec',
      accent: '#3a86ff',
      background: '#ffbe0b',
      text: '#000000'
    },
    features: ['Contrasting colors', 'Grunge textures', 'Bold typography', 'Pop culture', 'Web 1.0']
  },
  
  'vintage': {
    category: 'Retro & Vintage',
    colors: {
      primary: '#8b4513',
      secondary: '#d2691e',
      accent: '#daa520',
      background: '#f5deb3',
      text: '#3e2723'
    },
    features: ['Brown/yellow', 'Old photos', 'Paper texture', 'Sepia tones', 'Aged appearance']
  },
  
  'artdeco': {
    category: 'Retro & Vintage',
    colors: {
      primary: '#d4af37',
      secondary: '#000000',
      accent: '#c0c0c0',
      background: '#1a1a1a',
      text: '#d4af37'
    },
    features: ['Geometric & gold', 'Luxury feel', 'Geometric patterns', 'Bold lines', '1920s-1940s']
  },
  
  'midcentury': {
    category: 'Retro & Vintage',
    colors: {
      primary: '#e63946',
      secondary: '#f1faee',
      accent: '#a8dadc',
      background: '#457b9d',
      text: '#1d3557'
    },
    features: ['50s & 60s', 'Organic shapes', 'Bold colors', 'Clean lines', 'Retro futuristic']
  },
  
  'retrofuturism': {
    category: 'Retro & Vintage',
    colors: {
      primary: '#00d9ff',
      secondary: '#ff6b9d',
      accent: '#c0ff00',
      background: '#1a1a2e',
      text: '#eaeaea'
    },
    features: ['Past vision of future', 'Space age', 'Atomic age', 'Optimistic future', 'Vintage sci-fi']
  },
  
  // 4. Minimal & Modern Themes
  'corporate': {
    category: 'Minimal & Modern',
    colors: {
      primary: '#0066cc',
      secondary: '#003d7a',
      accent: '#00a3e0',
      background: '#ffffff',
      text: '#333333'
    },
    features: ['Formal & professional', 'Blue/white', 'Trust-building', 'Business-oriented']
  },
  
  'swiss': {
    category: 'Minimal & Modern',
    colors: {
      primary: '#ff0000',
      secondary: '#000000',
      accent: '#ffffff',
      background: '#ffffff',
      text: '#000000'
    },
    features: ['Very organized', 'Grid-based', 'Sans-Serif fonts', 'Mathematical precision']
  },
  
  'brutalism': {
    category: 'Minimal & Modern',
    colors: {
      primary: '#ff0000',
      secondary: '#00ff00',
      accent: '#0000ff',
      background: '#ffffff',
      text: '#000000'
    },
    features: ['Intentionally raw', 'Harsh colors', 'System fonts', 'No refinement', 'Anti-design']
  },
  
  // 5. Hand-drawn & Organic Themes
  'doodle': {
    category: 'Hand-drawn & Organic',
    colors: {
      primary: '#ff6b6b',
      secondary: '#4ecdc4',
      accent: '#ffe66d',
      background: '#ffffff',
      text: '#2d3436'
    },
    features: ['Hand-drawn', 'Imperfect lines', 'Playful & fun', 'Sketch style']
  },
  
  'organic': {
    category: 'Hand-drawn & Organic',
    colors: {
      primary: '#06d6a0',
      secondary: '#118ab2',
      accent: '#ef476f',
      background: '#ffd166',
      text: '#073b4c'
    },
    features: ['Irregular shapes', 'Ink blots', 'Natural shapes', 'Fluid forms', 'Nature-inspired']
  },
  
  'earthy': {
    category: 'Hand-drawn & Organic',
    colors: {
      primary: '#6a994e',
      secondary: '#a7c957',
      accent: '#f2e8cf',
      background: '#bc4749',
      text: '#386641'
    },
    features: ['Earthy colors', 'Green & brown', 'Nature feel', 'Sustainable', 'Eco-friendly']
  },
  
  // 6. Special & Popular Themes
  'memphis': {
    category: 'Special & Popular',
    colors: {
      primary: '#ff6b9d',
      secondary: '#c06c84',
      accent: '#f67280',
      background: '#355c7d',
      text: '#f8b195'
    },
    features: ['80s style', 'Dots & lines', 'Geometric & colorful', 'Playful patterns', 'Postmodern']
  },
  
  'bauhaus': {
    category: 'Special & Popular',
    colors: {
      primary: '#ff0000',
      secondary: '#ffff00',
      accent: '#0000ff',
      background: '#ffffff',
      text: '#000000'
    },
    features: ['Art + industry', 'Primary colors', 'Simple geometric shapes', 'Functional design', 'Modernist']
  },
  
  'steampunk': {
    category: 'Special & Popular',
    colors: {
      primary: '#8b4513',
      secondary: '#cd7f32',
      accent: '#daa520',
      background: '#2f1b0c',
      text: '#f5deb3'
    },
    features: ['Victorian + steam', 'Gears', 'Copper & brown', 'Industrial', 'Victorian era']
  },
  
  'y2k': {
    category: 'Special & Popular',
    colors: {
      primary: '#c0c0c0',
      secondary: '#00ff00',
      accent: '#ff00ff',
      background: '#000000',
      text: '#00ff00'
    },
    features: ['Early 2000s', 'Chrome & silver', 'Matrix-like', 'Old tech', 'Millennium aesthetic']
  }
};

console.log('🎨 Complete Theme Generator');
console.log('============================\n');
console.log(`Total themes to generate: ${Object.keys(allThemes).length}\n`);

// تولید فایل‌های SCSS
Object.entries(allThemes).forEach(([themeName, themeData]) => {
  const fileName = `${themeName}-theme.scss`;
  const filePath = path.join(themesDir, fileName);
  
  console.log(`Generating: ${fileName}...`);
  
  // محتوای فایل SCSS را اینجا می‌توانید تولید کنید
  // برای مثال، یک template ساده:
  const scssContent = generateThemeScss(themeName, themeData);
  
  try {
    fs.writeFileSync(filePath, scssContent, 'utf8');
    console.log(`✅ Created: ${fileName}`);
  } catch (error) {
    console.error(`❌ Error creating ${fileName}:`, error.message);
  }
});

console.log('\n✨ Theme generation complete!');

function generateThemeScss(themeName, themeData) {
  return `/**
 * ${themeName.toUpperCase()} Theme
 * Category: ${themeData.category}
 * Features: ${themeData.features.join(', ')}
 */

.${themeName}-theme {
  /* Color Variables */
  --primary-color: ${themeData.colors.primary};
  --secondary-color: ${themeData.colors.secondary};
  --accent-color: ${themeData.colors.accent};
  --background-color: ${themeData.colors.background};
  --text-color: ${themeData.colors.text};
  
  /* Add your theme-specific styles here */
}
`;
}

module.exports = allThemes;
