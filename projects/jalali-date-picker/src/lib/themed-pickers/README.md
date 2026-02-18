# Themed Date Picker Components

## استفاده

هر تم یک کامپوننت مستقل است:

```typescript
import { MaterialDatePickerComponent } from 'jalali-date-picker/themed-pickers';

@Component({
  imports: [MaterialDatePickerComponent],
  template: '<jalali-material-date-picker [(ngModel)]="date"></jalali-material-date-picker>'
})
```

## مزایا

- ✅ **Encapsulation کامل** - هر تم استایل مستقل خودش را دارد
- ✅ **Tree-shaking** - فقط تم‌های استفاده شده load می‌شوند
- ✅ **No conflicts** - هیچ تداخل استایلی نیست
- ✅ **Lazy loading** - تم‌ها به صورت lazy load می‌شوند

## لیست کامپوننت‌ها

- `<jalali-material-date-picker>` - Material Design
- `<jalali-material-you-date-picker>` - Material You
- `<jalali-fluent-date-picker>` - Fluent Design
- `<jalali-hig-date-picker>` - Human Interface Guidelines
- `<jalali-neumorphism-date-picker>` - Neumorphism
- `<jalali-glassmorphism-date-picker>` - Glassmorphism
- `<jalali-claymorphism-date-picker>` - Claymorphism
- `<jalali-neon-date-picker>` - Neon
- `<jalali-synthwave-date-picker>` - Synthwave
- `<jalali-cyberpunk-date-picker>` - Cyberpunk
- `<jalali-vaporwave-date-picker>` - Vaporwave
- `<jalali-glitch-date-picker>` - Glitch
- `<jalali-retrowave-date-picker>` - Retrowave
- `<jalali-win95-date-picker>` - Windows 95
- `<jalali-retro80s-date-picker>` - Retro 80s
- `<jalali-retro90s-date-picker>` - Retro 90s
- `<jalali-vintage-date-picker>` - Vintage
- `<jalali-artdeco-date-picker>` - Art Deco
- `<jalali-midcentury-date-picker>` - Mid-Century
- `<jalali-retrofuturism-date-picker>` - Retro Futurism
- `<jalali-minimal-date-picker>` - Minimal
- `<jalali-modern-date-picker>` - Modern
- `<jalali-corporate-date-picker>` - Corporate
- `<jalali-swiss-date-picker>` - Swiss
- `<jalali-brutalism-date-picker>` - Brutalism
- `<jalali-paper-date-picker>` - Paper
- `<jalali-doodle-date-picker>` - Doodle
- `<jalali-organic-date-picker>` - Organic
- `<jalali-earthy-date-picker>` - Earthy
- `<jalali-memphis-date-picker>` - Memphis
- `<jalali-bauhaus-date-picker>` - Bauhaus
- `<jalali-steampunk-date-picker>` - Steampunk
- `<jalali-y2k-date-picker>` - Y2K
- `<jalali-terminal-date-picker>` - Terminal
- `<jalali-hud-date-picker>` - HUD
- `<jalali-scifi-date-picker>` - Sci-Fi
- `<jalali-luxury-date-picker>` - Luxury
- `<jalali-aurora-date-picker>` - Aurora
- `<jalali-desert-date-picker>` - Desert
- `<jalali-forest-date-picker>` - Forest
- `<jalali-ocean-date-picker>` - Ocean
- `<jalali-dark-date-picker>` - Dark
- `<jalali-sunset-date-picker>` - Sunset
- `<jalali-rose-date-picker>` - Rose
- `<jalali-pastel-date-picker>` - Pastel
- `<jalali-midnight-date-picker>` - Midnight
- `<jalali-monochrome-date-picker>` - Monochrome
- `<jalali-gradient-date-picker>` - Gradient

## نحوه استفاده

### روش 1: Import مستقیم
```typescript
import { MaterialDatePickerComponent } from 'jalali-date-picker/themed-pickers';

@Component({
  standalone: true,
  imports: [MaterialDatePickerComponent],
  template: '<jalali-material-date-picker [(ngModel)]="date"></jalali-material-date-picker>'
})
```

### روش 2: Lazy Loading
```typescript
const routes: Routes = [
  {
    path: 'material',
    loadComponent: () => import('jalali-date-picker/themed-pickers').then(m => m.MaterialDatePickerComponent)
  }
];
```

### روش 3: Dynamic Import
```typescript
async loadTheme(themeName: string) {
  const module = await import(`jalali-date-picker/themed-pickers`);
  const componentClass = module[`${themeName}DatePickerComponent`];
  // Use componentClass
}
```
