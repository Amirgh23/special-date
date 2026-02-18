/**
 * Generate Demo HTML for remaining themes
 */

const remainingThemes = [
  // Special & Popular (4)
  { name: 'Memphis', selector: 'memphis', badge: 'Colorful', gradient: '#ff6b9d, #ff4d88' },
  { name: 'Bauhaus', selector: 'bauhaus', badge: 'Geometric', gradient: '#e63946, #d62828' },
  { name: 'Steampunk', selector: 'steampunk', badge: 'Victorian', gradient: '#8b4513, #6b3410' },
  { name: 'Y2K', selector: 'y2k', badge: 'Millennium', gradient: '#c77dff, #9d4edd' },
  
  // Other (15)
  { name: 'Terminal', selector: 'terminal', badge: 'CLI', gradient: '#22c55e, #16a34a' },
  { name: 'HUD', selector: 'hud', badge: 'Display', gradient: '#00ffff, #00cccc' },
  { name: 'Sci-Fi', selector: 'scifi', badge: 'Future', gradient: '#4cc9f0, #3a9fc0' },
  { name: 'Luxury', selector: 'luxury', badge: 'Gold', gradient: '#d4af37, #b8942e' },
  { name: 'Aurora', selector: 'aurora', badge: 'Northern', gradient: '#7209b7, #560bad' },
  { name: 'Desert', selector: 'desert', badge: 'Sand', gradient: '#dda15e, #bc6c25' },
  { name: 'Forest', selector: 'forest', badge: 'Green', gradient: '#2d6a4f, #1b4332' },
  { name: 'Ocean', selector: 'ocean', badge: 'Blue', gradient: '#0077b6, #023e8a' },
  { name: 'Dark', selector: 'dark', badge: 'Night', gradient: '#1a1a1a, #000000' },
  { name: 'Sunset', selector: 'sunset', badge: 'Warm', gradient: '#ff6b35, #f7931e' },
  { name: 'Rose', selector: 'rose', badge: 'Pink', gradient: '#ff006e, #d90058' },
  { name: 'Pastel', selector: 'pastel', badge: 'Soft', gradient: '#ffc8dd, #ffafcc' },
  { name: 'Midnight', selector: 'midnight', badge: 'Dark', gradient: '#03045e, #023e8a' },
  { name: 'Monochrome', selector: 'monochrome', badge: 'B&W', gradient: '#000000, #333333' },
  { name: 'Gradient', selector: 'gradient', badge: 'Colorful', gradient: '#667eea, #764ba2' },
];

function generateThemeCard(theme) {
  return `      <div class="theme-card">
        <div class="theme-header" style="background: linear-gradient(135deg, ${theme.gradient});">
          <h3>${theme.name}</h3>
          <span class="badge">${theme.badge}</span>
        </div>
        <div class="theme-body">
          <jalali-${theme.selector}-date-picker [(ngModel)]="selectedDate"></jalali-${theme.selector}-date-picker>
        </div>
        <div class="theme-footer">
          <code>&lt;jalali-${theme.selector}-date-picker&gt;</code>
        </div>
      </div>
`;
}

// Special & Popular
console.log('\n<!-- Special & Popular -->');
console.log('  <section class="theme-category">');
console.log('    <h2 class="category-title">');
console.log('      <span class="category-icon">⭐</span>');
console.log('      Special & Popular (4 تم)');
console.log('    </h2>');
console.log('    <div class="themes-grid">');
remainingThemes.slice(0, 4).forEach(theme => {
  console.log(generateThemeCard(theme));
});
console.log('    </div>');
console.log('  </section>\n');

// Other
console.log('<!-- Other -->');
console.log('  <section class="theme-category">');
console.log('    <h2 class="category-title">');
console.log('      <span class="category-icon">🎭</span>');
console.log('      Other Themes (15 تم)');
console.log('    </h2>');
console.log('    <div class="themes-grid">');
remainingThemes.slice(4).forEach(theme => {
  console.log(generateThemeCard(theme));
});
console.log('    </div>');
console.log('  </section>');
