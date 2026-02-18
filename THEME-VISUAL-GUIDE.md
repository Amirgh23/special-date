# راهنمای بصری تم‌ها

این سند نمونه‌های کد CSS برای هر تم را نشان می‌دهد تا تفاوت‌های بصری واضح‌تر شود.

## 🎨 مقایسه تم‌ها

### 1. Win95 vs Modern

**Win95 (Retro):**
```scss
border-top: 2px solid #ffffff;
border-left: 2px solid #ffffff;
border-right: 2px solid #000000;
border-bottom: 2px solid #000000;
border-radius: 0;
font-family: 'MS Sans Serif';
```

**Modern (Contemporary):**
```scss
border: 2px solid rgba(99, 102, 241, 0.2);
border-radius: 12px;
font-family: 'Inter';
box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
```

### 2. Terminal vs Neon

**Terminal (CRT):**
```scss
background: rgba(10, 10, 46, 0.6);
border: 2px solid rgba(34, 197, 94, 0.25);
border-radius: 0;
font-family: 'Courier New', monospace;
text-shadow: 0 0 3px rgba(187, 247, 208, 0.5);

// Scanline effect
&::before {
  background: repeating-linear-gradient(
    0deg,
    transparent,
    transparent 2px,
    rgba(34, 197, 94, 0.03) 2px,
    rgba(34, 197, 94, 0.03) 4px
  );
}
```

**Neon (Cyberpunk):**
```scss
background: rgba(26, 31, 53, 0.9);
border: 2px solid rgba(19, 255, 170, 0.15);
border-radius: 8px;
font-family: 'Orbitron', sans-serif;
text-shadow: 0 0 5px rgba(248, 250, 252, 0.5);
box-shadow: 
  0 0 30px rgba(168, 85, 247, 0.5),
  0 0 50px rgba(34, 211, 238, 0.2);
```

### 3. Glassmorphism vs Luxury

**Glassmorphism (Frosted Glass):**
```scss
background: rgba(255, 255, 255, 0.15);
backdrop-filter: blur(20px) saturate(180%);
border: 1px solid rgba(255, 255, 255, 0.3);
border-radius: 16px;
box-shadow: 
  0 8px 32px rgba(0, 0, 0, 0.1),
  inset 0 1px 0 rgba(255, 255, 255, 0.5);
```

**Luxury (Gold & Elegant):**
```scss
background: linear-gradient(
  135deg, 
  rgba(42, 36, 32, 0.8) 0%, 
  rgba(26, 22, 20, 0.8) 100%
);
border: 2px solid rgba(212, 175, 55, 0.3);
border-radius: 16px;
font-family: 'Playfair Display', serif;
box-shadow: 
  inset 0 2px 8px rgba(0, 0, 0, 0.3),
  0 0 20px rgba(212, 175, 55, 0.1);
```

### 4. Paper vs Monochrome

**Paper (Notebook):**
```scss
background: white;
border: 2px solid #fcd34d;
border-radius: 6px;
font-family: 'Kalam', cursive;
box-shadow: 
  inset 0 1px 3px rgba(0, 0, 0, 0.08),
  0 1px 0 rgba(255, 255, 255, 0.8);

&:hover {
  transform: translateY(-2px) rotate(-1deg);
}
```

**Monochrome (Black & White):**
```scss
background: white;
border: 2px solid #000000;
border-radius: 0;
font-family: 'IBM Plex Mono', monospace;
box-shadow: 4px 4px 0 rgba(0, 0, 0, 0.1);

&:hover {
  transform: translate(-2px, -2px);
  box-shadow: 6px 6px 0 rgba(0, 0, 0, 0.2);
}
```

### 5. HUD vs Sci-Fi

**HUD (Military Display):**
```scss
background: rgba(0, 20, 40, 0.8);
border: 2px solid rgba(0, 255, 255, 0.3);
border-radius: 0;
font-family: 'Share Tech Mono', monospace;
text-shadow: 0 0 5px rgba(0, 255, 255, 0.5);
clip-path: polygon(
  8px 0, 100% 0, 
  100% calc(100% - 8px), 
  calc(100% - 8px) 100%, 
  0 100%, 0 8px
);

&::before {
  content: '[ ';
}
&::after {
  content: ' ]';
}
```

**Sci-Fi (Holographic):**
```scss
background: rgba(10, 10, 46, 0.7);
border: 2px solid rgba(139, 92, 246, 0.3);
border-radius: 4px;
font-family: 'Exo 2', sans-serif;
text-shadow: 0 0 8px rgba(167, 139, 250, 0.6);

&::before {
  content: '';
  background: linear-gradient(
    45deg, 
    transparent 30%, 
    rgba(139, 92, 246, 0.3) 50%, 
    transparent 70%
  );
  background-size: 200% 200%;
  animation: hologram-scan 3s linear infinite;
}
```

## 🎭 افکت‌های ویژه

### Scanlines (Terminal)
```scss
&::before {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0; bottom: 0;
  background: repeating-linear-gradient(
    0deg,
    transparent,
    transparent 2px,
    rgba(34, 197, 94, 0.03) 2px,
    rgba(34, 197, 94, 0.03) 4px
  );
  pointer-events: none;
}
```

### Multi-layer Glow (Neon)
```scss
box-shadow: 
  0 0 25px rgba(168, 85, 247, 0.6),
  0 0 50px rgba(34, 211, 238, 0.3),
  inset 0 0 15px rgba(168, 85, 247, 0.2);
```

### Hologram Animation (Sci-Fi)
```scss
@keyframes hologram-scan {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}

&::before {
  background: linear-gradient(
    45deg, 
    transparent 30%, 
    rgba(139, 92, 246, 0.3) 50%, 
    transparent 70%
  );
  background-size: 200% 200%;
  animation: hologram-scan 3s linear infinite;
}
```

### Clipped Corners (HUD)
```scss
clip-path: polygon(
  8px 0, 100% 0, 
  100% calc(100% - 8px), 
  calc(100% - 8px) 100%, 
  0 100%, 0 8px
);
```

### Hard Shadows (Monochrome)
```scss
box-shadow: 4px 4px 0 rgba(0, 0, 0, 1);

&:hover {
  transform: translate(-2px, -2px);
  box-shadow: 6px 6px 0 rgba(0, 0, 0, 1);
}
```

### Backdrop Blur (Glassmorphism)
```scss
background: rgba(255, 255, 255, 0.15);
backdrop-filter: blur(20px) saturate(180%);
-webkit-backdrop-filter: blur(20px) saturate(180%);
```

## 🌈 گرادیانت‌ها

### Luxury (Gold)
```scss
background: linear-gradient(
  135deg,
  #d4af37 0%,
  #b8860b 100%
);
```

### Aurora (Northern Lights)
```scss
background: linear-gradient(
  135deg,
  rgba(19, 255, 170, 0.3),
  rgba(167, 139, 250, 0.3)
);
```

### Sunset (Warm)
```scss
background: linear-gradient(
  135deg,
  rgba(254, 243, 199, 1) 0%,
  rgba(254, 215, 170, 1) 100%
);
```

### Gradient Theme (Multi-color)
```scss
background: linear-gradient(
  135deg,
  #667eea 0%,
  #764ba2 25%,
  #f093fb 50%,
  #4facfe 75%,
  #00f2fe 100%
);
```

## 📐 Border Radius مقایسه

```scss
// مربع کامل
Win95, Terminal, HUD, Monochrome: 0px

// کوچک
Minimal: 6px

// متوسط
Modern: 12px
Dark: 10px
Light: 8px
Midnight: 12px

// بزرگ
Luxury: 16px
Forest: 20px
Ocean: 24px
Glassmorphism: 16px
Pastel: 20px
Rose: 18px
Sunset: 20px
```

## 🔤 فونت‌ها

```scss
// Retro
Win95: 'MS Sans Serif', Arial, sans-serif

// Monospace
Terminal: 'Courier New', 'Monaco', monospace
HUD: 'Share Tech Mono', 'Roboto Mono', monospace
Mono: 'IBM Plex Mono', 'Courier New', monospace

// Serif
Luxury: 'Playfair Display', 'Georgia', serif

// Futuristic
Neon: 'Orbitron', 'Rajdhani', sans-serif
Sci-Fi: 'Exo 2', 'Audiowide', sans-serif

// Handwritten
Paper: 'Kalam', 'Patrick Hand', cursive

// Modern Sans
Modern: 'Inter', 'SF Pro Display', sans-serif
Minimal: 'Inter', 'Helvetica Neue', sans-serif
Ocean: 'Poppins', 'Inter', sans-serif
Forest: 'Nunito', 'Quicksand', sans-serif
Pastel: 'Quicksand', 'Comfortaa', sans-serif
```

## 🎬 انیمیشن‌ها

### Hover Transforms

```scss
// Scale + TranslateY (اکثر تم‌ها)
&:hover {
  transform: translateY(-3px) scale(1.05);
}

// Rotate (Paper, Desert)
&:hover {
  transform: translateY(-2px) rotate(-1deg);
}

// Hard Shadow Movement (Monochrome)
&:hover {
  transform: translate(-2px, -2px);
  box-shadow: 6px 6px 0 rgba(0, 0, 0, 1);
}

// Scale Only (Neon, HUD)
&:hover {
  transform: scale(1.15);
}
```

### Special Animations

```scss
// Hologram Scan (Sci-Fi)
@keyframes hologram-scan {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}

// Shimmer (Luxury)
@keyframes shimmer {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}

// Flicker (Terminal)
@keyframes flicker {
  0% { opacity: 0.97; }
  50% { opacity: 1; }
  100% { opacity: 0.97; }
}
```

## 💡 نکات طراحی

1. **Win95:** استفاده از بوردرهای 3D با رنگ‌های روشن/تیره
2. **Terminal:** Scanlines + Glow برای احساس CRT
3. **Luxury:** گرادیانت طلایی + فونت serif
4. **Neon:** چندین لایه glow با رنگ‌های vibrant
5. **Sci-Fi:** Hologram animation + clip-path
6. **Glassmorphism:** Backdrop blur + شفافیت
7. **HUD:** Clipped corners + براکت‌ها
8. **Monochrome:** Hard shadows + بدون رنگ
9. **Paper:** Handwritten font + افکت چرخش
10. **Modern:** Clean + Smooth animations

هر تم با دقت طراحی شده تا احساس و ظاهر منحصر به فردی داشته باشد.
