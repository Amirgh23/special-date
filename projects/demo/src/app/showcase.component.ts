import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { JalaliDateService } from '../../../jalali-date-picker/src/lib/core/services/jalali-date.service';

// Import all 48 themed components
import * as ThemedPickers from '../../../jalali-date-picker/src/lib/themed-pickers';

@Component({
  selector: 'app-showcase',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ThemedPickers.MaterialDatePickerComponent,
    ThemedPickers.MaterialYouDatePickerComponent,
    ThemedPickers.FluentDatePickerComponent,
    ThemedPickers.HigDatePickerComponent,
    ThemedPickers.NeumorphismDatePickerComponent,
    ThemedPickers.GlassmorphismDatePickerComponent,
    ThemedPickers.ClaymorphismDatePickerComponent,
    ThemedPickers.NeonDatePickerComponent,
    ThemedPickers.SynthwaveDatePickerComponent,
    ThemedPickers.CyberpunkDatePickerComponent,
    ThemedPickers.VaporwaveDatePickerComponent,
    ThemedPickers.GlitchDatePickerComponent,
    ThemedPickers.RetrowaveDatePickerComponent,
    ThemedPickers.Win95DatePickerComponent,
    ThemedPickers.Retro80sDatePickerComponent,
    ThemedPickers.Retro90sDatePickerComponent,
    ThemedPickers.VintageDatePickerComponent,
    ThemedPickers.ArtdecoDatePickerComponent,
    ThemedPickers.MidcenturyDatePickerComponent,
    ThemedPickers.RetrofuturismDatePickerComponent,
    ThemedPickers.MinimalDatePickerComponent,
    ThemedPickers.ModernDatePickerComponent,
    ThemedPickers.CorporateDatePickerComponent,
    ThemedPickers.SwissDatePickerComponent,
    ThemedPickers.BrutalismDatePickerComponent,
    ThemedPickers.PaperDatePickerComponent,
    ThemedPickers.DoodleDatePickerComponent,
    ThemedPickers.OrganicDatePickerComponent,
    ThemedPickers.EarthyDatePickerComponent,
    ThemedPickers.MemphisDatePickerComponent,
    ThemedPickers.BauhausDatePickerComponent,
    ThemedPickers.SteampunkDatePickerComponent,
    ThemedPickers.Y2kDatePickerComponent,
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
  templateUrl: './showcase.component.html',
  styleUrls: ['./showcase.component.scss'],
})
export class ShowcaseComponent implements OnInit, OnDestroy {
  selectedDate: Date | null = null;
  isPickerOpen = false;
  currentTheme = 'Material';
  pickerInitialized = false;
  searchQuery = '';
  activeCategory = 'همه';

  readonly categories = ['همه', 'مدرن', 'رترو', 'خلاقانه', 'تیره', 'طبیعت'];

  themes = [
    { name: 'Material', selector: 'jalali-material-date-picker', emoji: '🎨' },
    { name: 'Material You', selector: 'jalali-material-you-date-picker', emoji: '🌈' },
    { name: 'Fluent', selector: 'jalali-fluent-date-picker', emoji: '🪟' },
    { name: 'HIG', selector: 'jalali-hig-date-picker', emoji: '🍎' },
    { name: 'Neumorphism', selector: 'jalali-neumorphism-date-picker', emoji: '🔘' },
    { name: 'Glassmorphism', selector: 'jalali-glassmorphism-date-picker', emoji: '💎' },
    { name: 'Claymorphism', selector: 'jalali-claymorphism-date-picker', emoji: '🎭' },
    { name: 'Neon', selector: 'jalali-neon-date-picker', emoji: '🟣' },
    { name: 'Synthwave', selector: 'jalali-synthwave-date-picker', emoji: '🌆' },
    { name: 'Cyberpunk', selector: 'jalali-cyberpunk-date-picker', emoji: '🤖' },
    { name: 'Vaporwave', selector: 'jalali-vaporwave-date-picker', emoji: '🌸' },
    { name: 'Glitch', selector: 'jalali-glitch-date-picker', emoji: '📟' },
    { name: 'Retrowave', selector: 'jalali-retrowave-date-picker', emoji: '🎸' },
    { name: 'Win95', selector: 'jalali-win95-date-picker', emoji: '🖥️' },
    { name: 'Retro 80s', selector: 'jalali-retro80s-date-picker', emoji: '📻' },
    { name: 'Retro 90s', selector: 'jalali-retro90s-date-picker', emoji: '📼' },
    { name: 'Vintage', selector: 'jalali-vintage-date-picker', emoji: '🎞️' },
    { name: 'Art Deco', selector: 'jalali-artdeco-date-picker', emoji: '✨' },
    { name: 'Mid-Century', selector: 'jalali-midcentury-date-picker', emoji: '🪑' },
    { name: 'Retrofuturism', selector: 'jalali-retrofuturism-date-picker', emoji: '🚀' },
    { name: 'Minimal', selector: 'jalali-minimal-date-picker', emoji: '⚪' },
    { name: 'Modern', selector: 'jalali-modern-date-picker', emoji: '🎯' },
    { name: 'Corporate', selector: 'jalali-corporate-date-picker', emoji: '💼' },
    { name: 'Swiss', selector: 'jalali-swiss-date-picker', emoji: '🇨🇭' },
    { name: 'Brutalism', selector: 'jalali-brutalism-date-picker', emoji: '🏗️' },
    { name: 'Paper', selector: 'jalali-paper-date-picker', emoji: '📄' },
    { name: 'Doodle', selector: 'jalali-doodle-date-picker', emoji: '✏️' },
    { name: 'Organic', selector: 'jalali-organic-date-picker', emoji: '🌿' },
    { name: 'Earthy', selector: 'jalali-earthy-date-picker', emoji: '🌍' },
    { name: 'Memphis', selector: 'jalali-memphis-date-picker', emoji: '🎨' },
    { name: 'Bauhaus', selector: 'jalali-bauhaus-date-picker', emoji: '⬛' },
    { name: 'Steampunk', selector: 'jalali-steampunk-date-picker', emoji: '⚙️' },
    { name: 'Y2K', selector: 'jalali-y2k-date-picker', emoji: '💿' },
    { name: 'Terminal', selector: 'jalali-terminal-date-picker', emoji: '🟩' },
    { name: 'HUD', selector: 'jalali-hud-date-picker', emoji: '🛠️' },
    { name: 'Sci-Fi', selector: 'jalali-scifi-date-picker', emoji: '🚀' },
    { name: 'Luxury', selector: 'jalali-luxury-date-picker', emoji: '💍' },
    { name: 'Aurora', selector: 'jalali-aurora-date-picker', emoji: '🌌' },
    { name: 'Desert', selector: 'jalali-desert-date-picker', emoji: '🏜️' },
    { name: 'Forest', selector: 'jalali-forest-date-picker', emoji: '🌲' },
    { name: 'Ocean', selector: 'jalali-ocean-date-picker', emoji: '🌊' },
    { name: 'Dark', selector: 'jalali-dark-date-picker', emoji: '🌑' },
    { name: 'Sunset', selector: 'jalali-sunset-date-picker', emoji: '🌅' },
    { name: 'Rose', selector: 'jalali-rose-date-picker', emoji: '🌹' },
    { name: 'Pastel', selector: 'jalali-pastel-date-picker', emoji: '🧁' },
    { name: 'Midnight', selector: 'jalali-midnight-date-picker', emoji: '🌙' },
    { name: 'Monochrome', selector: 'jalali-monochrome-date-picker', emoji: '⬛' },
    { name: 'Gradient', selector: 'jalali-gradient-date-picker', emoji: '🌈' },
  ];

  constructor(private jalaliDateService: JalaliDateService) {}

  get filteredThemes() {
    const query = this.searchQuery.trim().toLowerCase();
    return this.themes.filter((theme, index) => {
      const category = this.getThemeCategory(index);
      const matchesCategory = this.activeCategory === 'همه' || category === this.activeCategory;
      const matchesQuery = !query || theme.name.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  }

  getThemeCategory(index: number): string {
    if (index <= 6 || (index >= 20 && index <= 24)) return 'مدرن';
    if (index >= 13 && index <= 19) return 'رترو';
    if ((index >= 7 && index <= 12) || (index >= 29 && index <= 36)) return 'خلاقانه';
    if (index === 33 || index === 34 || index === 35 || index === 41 || index === 45) return 'تیره';
    if ((index >= 27 && index <= 28) || (index >= 37 && index <= 44)) return 'طبیعت';
    return 'مدرن';
  }

  clearFilters() {
    this.searchQuery = '';
    this.activeCategory = 'همه';
  }

  ngOnInit() {
    this.selectedDate = new Date();
  }

  ngOnDestroy() {
    // Ensure body scroll is restored when component is destroyed
    document.body.style.overflow = '';
  }

  onDateSelect(date: Date) {
    this.selectedDate = date;
    const jalaliDate = this.jalaliDateService.gregorianToJalali(date);
    console.log(`Selected: ${jalaliDate.formatted}`);
  }

  formatDate(date: Date | null): string {
    if (!date) return '';
    const jalaliDate = this.jalaliDateService.gregorianToJalali(date);
    return jalaliDate.formatted;
  }

  selectTheme(themeName: string) {
    this.currentTheme = themeName;
    this.isPickerOpen = true;
    this.pickerInitialized = false;
    // Prevent body scroll when picker is open
    document.body.style.overflow = 'hidden';

    // Initialize picker after view renders
    setTimeout(() => {
      this.pickerInitialized = true;
      this.initializePickerDisplay();
    }, 100);
  }

  private initializePickerDisplay() {
    // Force calendar to be visible
    const picker = document.querySelector(
      `jalali-${this.currentTheme.toLowerCase().replace(/\s+/g, '-')}-date-picker`,
    );
    if (picker) {
      const calendarPopup = picker.querySelector('.calendar-popup');
      if (calendarPopup) {
        (calendarPopup as HTMLElement).style.display = 'block';
        (calendarPopup as HTMLElement).style.position = 'static';
        (calendarPopup as HTMLElement).style.visibility = 'visible';
        (calendarPopup as HTMLElement).style.opacity = '1';
      }
    }
  }

  closePicker() {
    this.isPickerOpen = false;
    // Restore body scroll when picker is closed
    document.body.style.overflow = '';
  }

  getCurrentTheme() {
    return this.themes.find((t) => t.name === this.currentTheme);
  }
}
