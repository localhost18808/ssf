# SSF Responsive Design - Quick Reference

## 📐 Responsive Units Cheatsheet

### Font Sizing
```css
/* Mobile headline (320px) */
font-size: clamp(28px, 6vw, 56px);

/* Mobile body text (320px) */
font-size: clamp(13px, 2.5vw, 16px);

/* Small text / labels */
font-size: clamp(11px, 2vw, 13px);
```

### Spacing
```css
/* Padding */
padding: clamp(12px, 2vw, 20px);

/* Margin */
margin: clamp(8px, 1.5vw, 12px);

/* Gap between items */
gap: clamp(12px, 2vw, 20px);
```

### Sizing
```css
/* Width */
width: clamp(32px, 8vw, 40px);

/* Height */
height: clamp(50px, 10vw, 60px);
```

---

## 🎯 Breakpoint Reference

| Width Range | Device Type | Columns | Notes |
|-------------|------------|---------|-------|
| 320-480px | Mobile | 2 | Hamburger menu, bottom nav |
| 481-768px | Small Tablet | 2-3 | Transition area |
| 769-1024px | Tablet | 3-4 | Horizontal nav starts |
| 1025-1440px | Laptop | 4-5 | Full features |
| 1441-1920px | Desktop | 5-6 | Wide layout |
| 1921px+ | Large Display | 6 | Centered max-width |

---

## 🔧 Common Patterns

### Responsive Container
```css
.container {
    width: 100%;
    max-width: min(1440px, calc(100% - 32px));
    margin: 0 auto;
    padding: 0 clamp(16px, 3vw, 48px);
}
```

### Responsive Grid
```css
.grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(clamp(150px, 22vw, 220px), 1fr));
    gap: clamp(16px, 2.5vw, 24px);
}
```

### Responsive Flexbox
```css
.flex {
    display: flex;
    gap: clamp(8px, 1.5vw, 16px);
    flex-wrap: wrap;
}
```

### Responsive Typography
```css
h1 { font-size: clamp(28px, 6vw, 56px); }
h2 { font-size: clamp(22px, 5vw, 32px); }
h3 { font-size: clamp(18px, 4vw, 24px); }
p  { font-size: clamp(13px, 2.5vw, 16px); }
```

---

## 📱 Mobile Navigation Structure

### HTML
```html
<!-- Hamburger button -->
<button class="hamburger-menu" id="hamburgerMenu"></button>

<!-- Mobile drawer -->
<div class="mobile-drawer-overlay" id="mobileDrawerOverlay"></div>
<div class="mobile-drawer" id="mobileDrawer">
    <!-- Navigation items -->
</div>

<!-- Bottom navigation -->
<nav class="mobile-bottom-nav">
    <button class="bottom-nav-item" data-nav="home">
        <i class="fas fa-home"></i>
    </button>
    <!-- More items -->
</nav>
```

### CSS (Mobile Only)
```css
@media (max-width: 768px) {
    .main-nav { display: none; }
    .hamburger-menu { display: flex; }
    .mobile-bottom-nav { display: flex; }
    body { padding-bottom: 60px; }
}
```

---

## 🎨 CSS Variables

```css
:root {
    /* Colors */
    --primary-dark: #001f3f;
    --accent-cyan: #00bcd4;
    
    /* Sizing */
    --mobile-nav-height: 60px;
    
    /* Safe Areas (iOS) */
    --safe-area-bottom: max(16px, env(safe-area-inset-bottom));
}
```

---

## ✅ Responsive Checklist

When adding new sections:

- [ ] Use `clamp()` for font sizes
- [ ] Use `clamp()` for padding/margins
- [ ] Use `auto-fill` or `auto-fit` for grids
- [ ] Test at 320px, 768px, 1440px
- [ ] Ensure no horizontal scroll
- [ ] Mobile first approach
- [ ] Touch targets 44px+ on mobile
- [ ] Safe area consideration for modals/navs

---

## 🐛 Common Issues & Fixes

### Text Overflow
**Problem**: Text doesn't wrap on small screens
**Solution**: Use `word-wrap: break-word; overflow-wrap: break-word;`

### Grid Gaps Too Large
**Problem**: Gaps don't scale on mobile
**Solution**: Use `gap: clamp(8px, 2vw, 20px);`

### Modal Too Wide on Mobile
**Problem**: Modal extends beyond screen
**Solution**: Use `max-width: clamp(280px, 95vw, 500px);`

### Navigation Overlaps Content
**Problem**: Mobile nav blocks content
**Solution**: Add `body { padding-bottom: var(--mobile-nav-height); }`

### Touch Targets Too Small
**Problem**: Buttons hard to click on mobile
**Solution**: Ensure min 44px x 44px size: `clamp(32px, 8vw, 40px)`

---

## 📊 Device Viewport Sizes

### iPhones
- iPhone SE: 375 x 667
- iPhone 12: 390 x 844
- iPhone 13 Pro Max: 428 x 926
- iPhone 14 Pro Max: 430 x 932

### Android Phones
- Galaxy S21: 360 x 800
- Galaxy S22: 360 x 800
- Pixel 6: 412 x 915
- OnePlus 9: 412 x 915

### Tablets
- iPad 10th Gen: 768 x 1024
- iPad Air: 820 x 1180
- iPad Pro 11": 834 x 1194
- iPad Pro 12.9": 1024 x 1366

### Desktops
- 1080p: 1920 x 1080
- 1440p: 2560 x 1440
- 4K: 3840 x 2160

---

## 🚀 Performance Tips

1. **Use CSS Grid/Flexbox** instead of floats
2. **Minimize media queries** with `clamp()`
3. **Use viewport units** for fluid scaling
4. **Avoid fixed dimensions** where possible
5. **Test mobile first** then scale up

---

## 📖 CSS Reference

```css
/* Viewport-Relative Units */
1vw = 1% of viewport width
1vh = 1% of viewport height
1vmin = smaller of vw/vh
1vmax = larger of vw/vh

/* clamp() Syntax */
clamp(min-value, preferred-value, max-value);

/* Examples */
clamp(20px, 5vw, 40px);     /* Scale 5% of width, min 20px, max 40px */
clamp(14px, 3vw, 18px);     /* Font size that scales */
clamp(16px, 2vw, 32px);     /* Padding that scales */
```

---

## 🎓 Testing Tools

- **Chrome DevTools**: F12 → Device Emulation
- **Firefox DevTools**: Responsive Design Mode (Ctrl+Shift+M)
- **BrowserStack**: Real device testing
- **Lighthouse**: Performance audit

---

**Last Updated**: 2024
**SSF - Premium Fish & Seafood Marketplace**
