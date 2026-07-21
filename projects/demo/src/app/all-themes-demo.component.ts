import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

// Import ALL 48 themed components
import * as ThemedPickers from '../../../jalali-date-picker/src/lib/themed-pickers';

@Component({
  selector: 'app-all-themes-demo',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    // System & Material
    ThemedPickers.MaterialDatePickerComponent,
    ThemedPickers.MaterialYouDatePickerComponent,
    ThemedPickers.FluentDatePickerComponent,
    ThemedPickers.HigDatePickerComponent,
    ThemedPickers.NeumorphismDatePickerComponent,
    ThemedPickers.GlassmorphismDatePickerComponent,
    ThemedPickers.ClaymorphismDatePickerComponent,
    // Neon & Cyberpunk
    ThemedPickers.NeonDatePickerComponent,
    ThemedPickers.SynthwaveDatePickerComponent,
    ThemedPickers.CyberpunkDatePickerComponent,
    ThemedPickers.VaporwaveDatePickerComponent,
    ThemedPickers.GlitchDatePickerComponent,
    ThemedPickers.RetrowaveDatePickerComponent,
    // Retro & Vintage
    ThemedPickers.Win95DatePickerComponent,
    ThemedPickers.Retro80sDatePickerComponent,
    ThemedPickers.Retro90sDatePickerComponent,
    ThemedPickers.VintageDatePickerComponent,
    ThemedPickers.ArtdecoDatePickerComponent,
    ThemedPickers.MidcenturyDatePickerComponent,
    ThemedPickers.RetrofuturismDatePickerComponent,
    // Minimal & Modern
    ThemedPickers.MinimalDatePickerComponent,
    ThemedPickers.ModernDatePickerComponent,
    ThemedPickers.CorporateDatePickerComponent,
    ThemedPickers.SwissDatePickerComponent,
    ThemedPickers.BrutalismDatePickerComponent,
    // Hand-drawn & Organic
    ThemedPickers.PaperDatePickerComponent,
    ThemedPickers.DoodleDatePickerComponent,
    ThemedPickers.OrganicDatePickerComponent,
    ThemedPickers.EarthyDatePickerComponent,
    // Special & Popular
    ThemedPickers.MemphisDatePickerComponent,
    ThemedPickers.BauhausDatePickerComponent,
    ThemedPickers.SteampunkDatePickerComponent,
    ThemedPickers.Y2kDatePickerComponent,
    // Other
    ThemedPickers.TerminalDatePickerComponent,
    ThemedPickers.HudDatePickerComponent,
    ThemedPickers.ScifiDatePickerComponent,
    ThemedPickers.LuxuryDatePickerComponent,
    ThemedPickers.AuroraDatePickerComponent,
    ThemedPickers.DesertDatePickerComponent,
    ThemedPickers.ForestDatePickerComponent,
    ThemedPickers.OceanDatePickerComponent,
    ThemedPickers.DarkDatePickerComponent,
    ThemedPickers.SunsetDatePickerComponent,
    ThemedPickers.RoseDatePickerComponent,
    ThemedPickers.PastelDatePickerComponent,
    ThemedPickers.MidnightDatePickerComponent,
    ThemedPickers.MonochromeDatePickerComponent,
    ThemedPickers.GradientDatePickerComponent,
  ],
  templateUrl: './all-themes-demo.component.html',
  styleUrls: ['./all-themes-demo.component.scss'],
})
export class AllThemesDemoComponent {
  selectedDate: Date = new Date();

  themes = [
    // System & Material (7)
    {
      category: 'System & Material',
      name: 'Material Design',
      selector: 'jalali-material-date-picker',
      badge: 'Google',
      color: '#1976d2',
    },
    {
      category: 'System & Material',
      name: 'Material You',
      selector: 'jalali-material-you-date-picker',
      badge: 'Google',
      color: '#6750a4',
    },
    {
      category: 'System & Material',
      name: 'Fluent Design',
      selector: 'jalali-fluent-date-picker',
      badge: 'Microsoft',
      color: '#0078d4',
    },
    {
      category: 'System & Material',
      name: 'HIG',
      selector: 'jalali-hig-date-picker',
      badge: 'Apple',
      color: '#007aff',
    },
    {
      category: 'System & Material',
      name: 'Neumorphism',
      selector: 'jalali-neumorphism-date-picker',
      badge: 'Soft UI',
      color: '#e0e5ec',
    },
    {
      category: 'System & Material',
      name: 'Glassmorphism',
      selector: 'jalali-glassmorphism-date-picker',
      badge: 'Glass',
      color: 'rgba(255,255,255,0.1)',
    },
    {
      category: 'System & Material',
      name: 'Claymorphism',
      selector: 'jalali-claymorphism-date-picker',
      badge: 'Clay',
      color: '#f5e6d3',
    },

    // Neon & Cyberpunk (6)
    {
      category: 'Neon & Cyberpunk',
      name: 'Neon',
      selector: 'jalali-neon-date-picker',
      badge: 'Glowing',
      color: '#13ffaa',
    },
    {
      category: 'Neon & Cyberpunk',
      name: 'Synthwave',
      selector: 'jalali-synthwave-date-picker',
      badge: 'Retro',
      color: '#ff006e',
    },
    {
      category: 'Neon & Cyberpunk',
      name: 'Cyberpunk',
      selector: 'jalali-cyberpunk-date-picker',
      badge: 'Future',
      color: '#00ffff',
    },
    {
      category: 'Neon & Cyberpunk',
      name: 'Vaporwave',
      selector: 'jalali-vaporwave-date-picker',
      badge: 'Aesthetic',
      color: '#ff71ce',
    },
    {
      category: 'Neon & Cyberpunk',
      name: 'Glitch',
      selector: 'jalali-glitch-date-picker',
      badge: 'Digital',
      color: '#00ff41',
    },
    {
      category: 'Neon & Cyberpunk',
      name: 'Retrowave',
      selector: 'jalali-retrowave-date-picker',
      badge: '80s',
      color: '#f72585',
    },

    // Retro & Vintage (7)
    {
      category: 'Retro & Vintage',
      name: 'Windows 95',
      selector: 'jalali-win95-date-picker',
      badge: 'Classic',
      color: '#008080',
    },
    {
      category: 'Retro & Vintage',
      name: 'Retro 80s',
      selector: 'jalali-retro80s-date-picker',
      badge: '1980s',
      color: '#ff6b9d',
    },
    {
      category: 'Retro & Vintage',
      name: 'Retro 90s',
      selector: 'jalali-retro90s-date-picker',
      badge: '1990s',
      color: '#9d4edd',
    },
    {
      category: 'Retro & Vintage',
      name: 'Vintage',
      selector: 'jalali-vintage-date-picker',
      badge: 'Old',
      color: '#8b4513',
    },
    {
      category: 'Retro & Vintage',
      name: 'Art Deco',
      selector: 'jalali-artdeco-date-picker',
      badge: '1920s',
      color: '#d4af37',
    },
    {
      category: 'Retro & Vintage',
      name: 'Mid-Century',
      selector: 'jalali-midcentury-date-picker',
      badge: '1950s',
      color: '#e07a5f',
    },
    {
      category: 'Retro & Vintage',
      name: 'Retro Futurism',
      selector: 'jalali-retrofuturism-date-picker',
      badge: 'Sci-Fi',
      color: '#4ecdc4',
    },

    // Minimal & Modern (5)
    {
      category: 'Minimal & Modern',
      name: 'Minimal',
      selector: 'jalali-minimal-date-picker',
      badge: 'Clean',
      color: '#000000',
    },
    {
      category: 'Minimal & Modern',
      name: 'Modern',
      selector: 'jalali-modern-date-picker',
      badge: 'Fresh',
      color: '#2d3748',
    },
    {
      category: 'Minimal & Modern',
      name: 'Corporate',
      selector: 'jalali-corporate-date-picker',
      badge: 'Business',
      color: '#1a365d',
    },
    {
      category: 'Minimal & Modern',
      name: 'Swiss',
      selector: 'jalali-swiss-date-picker',
      badge: 'Grid',
      color: '#e53e3e',
    },
    {
      category: 'Minimal & Modern',
      name: 'Brutalism',
      selector: 'jalali-brutalism-date-picker',
      badge: 'Raw',
      color: '#000000',
    },

    // Hand-drawn & Organic (4)
    {
      category: 'Hand-drawn & Organic',
      name: 'Paper',
      selector: 'jalali-paper-date-picker',
      badge: 'Texture',
      color: '#f5f5dc',
    },
    {
      category: 'Hand-drawn & Organic',
      name: 'Doodle',
      selector: 'jalali-doodle-date-picker',
      badge: 'Sketch',
      color: '#ff6b6b',
    },
    {
      category: 'Hand-drawn & Organic',
      name: 'Organic',
      selector: 'jalali-organic-date-picker',
      badge: 'Natural',
      color: '#52b788',
    },
    {
      category: 'Hand-drawn & Organic',
      name: 'Earthy',
      selector: 'jalali-earthy-date-picker',
      badge: 'Nature',
      color: '#8b7355',
    },

    // Special & Popular (4)
    {
      category: 'Special & Popular',
      name: 'Memphis',
      selector: 'jalali-memphis-date-picker',
      badge: 'Colorful',
      color: '#ff6b9d',
    },
    {
      category: 'Special & Popular',
      name: 'Bauhaus',
      selector: 'jalali-bauhaus-date-picker',
      badge: 'Geometric',
      color: '#e63946',
    },
    {
      category: 'Special & Popular',
      name: 'Steampunk',
      selector: 'jalali-steampunk-date-picker',
      badge: 'Victorian',
      color: '#8b4513',
    },
    {
      category: 'Special & Popular',
      name: 'Y2K',
      selector: 'jalali-y2k-date-picker',
      badge: 'Millennium',
      color: '#c77dff',
    },

    // Other (15)
    {
      category: 'Other',
      name: 'Terminal',
      selector: 'jalali-terminal-date-picker',
      badge: 'CLI',
      color: '#22c55e',
    },
    {
      category: 'Other',
      name: 'HUD',
      selector: 'jalali-hud-date-picker',
      badge: 'Display',
      color: '#00ffff',
    },
    {
      category: 'Other',
      name: 'Sci-Fi',
      selector: 'jalali-scifi-date-picker',
      badge: 'Future',
      color: '#4cc9f0',
    },
    {
      category: 'Other',
      name: 'Luxury',
      selector: 'jalali-luxury-date-picker',
      badge: 'Gold',
      color: '#d4af37',
    },
    {
      category: 'Other',
      name: 'Aurora',
      selector: 'jalali-aurora-date-picker',
      badge: 'Northern',
      color: '#7209b7',
    },
    {
      category: 'Other',
      name: 'Desert',
      selector: 'jalali-desert-date-picker',
      badge: 'Sand',
      color: '#dda15e',
    },
    {
      category: 'Other',
      name: 'Forest',
      selector: 'jalali-forest-date-picker',
      badge: 'Green',
      color: '#2d6a4f',
    },
    {
      category: 'Other',
      name: 'Ocean',
      selector: 'jalali-ocean-date-picker',
      badge: 'Blue',
      color: '#0077b6',
    },
    {
      category: 'Other',
      name: 'Dark',
      selector: 'jalali-dark-date-picker',
      badge: 'Night',
      color: '#1a1a1a',
    },
    {
      category: 'Other',
      name: 'Sunset',
      selector: 'jalali-sunset-date-picker',
      badge: 'Warm',
      color: '#ff6b35',
    },
    {
      category: 'Other',
      name: 'Rose',
      selector: 'jalali-rose-date-picker',
      badge: 'Pink',
      color: '#ff006e',
    },
    {
      category: 'Other',
      name: 'Pastel',
      selector: 'jalali-pastel-date-picker',
      badge: 'Soft',
      color: '#ffc8dd',
    },
    {
      category: 'Other',
      name: 'Midnight',
      selector: 'jalali-midnight-date-picker',
      badge: 'Dark',
      color: '#03045e',
    },
    {
      category: 'Other',
      name: 'Monochrome',
      selector: 'jalali-monochrome-date-picker',
      badge: 'B&W',
      color: '#000000',
    },
    {
      category: 'Other',
      name: 'Gradient',
      selector: 'jalali-gradient-date-picker',
      badge: 'Colorful',
      color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    },
  ];

  getThemesByCategory(category: string) {
    return this.themes.filter((t) => t.category === category);
  }

  categories = [
    'System & Material',
    'Neon & Cyberpunk',
    'Retro & Vintage',
    'Minimal & Modern',
    'Hand-drawn & Organic',
    'Special & Popular',
    'Other',
  ];
}
