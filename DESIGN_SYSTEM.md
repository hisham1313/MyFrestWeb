# Design System Documentation
## Luxe Ecommerce Website

---

## 🎨 Color Palette

### Primary Colors

**Primary (Deep Black)**
- **Hex**: `#111111`
- **Usage**: Main headings, navigation text, buttons, footer background
- **Purpose**: Creates strong contrast and premium feel
- **Accessibility**: WCAG AAA compliant on white backgrounds

**Secondary (Charcoal Gray)**
- **Hex**: `#666666`
- **Usage**: Body text, descriptions, secondary information
- **Purpose**: Reduces eye strain compared to pure black
- **Accessibility**: WCAG AA compliant (4.5:1 contrast ratio)

**Accent (Warm Gold)**
- **Hex**: `#d4a373`
- **Usage**: Subtle highlights, hover states (optional)
- **Purpose**: Adds warmth without being flashy
- **Note**: Used sparingly to maintain minimalist aesthetic

---

### Background Colors

**Pure White**
- **Hex**: `#ffffff`
- **Usage**: Main background, cards, buttons
- **Purpose**: Clean, spacious feel

**Off-White (Light Gray)**
- **Hex**: `#f9f9f9`
- **Usage**: Alternate section backgrounds
- **Purpose**: Creates visual separation without harsh contrast

**Border Color**
- **Hex**: `#e5e5e5`
- **Usage**: Dividers, card borders, subtle separators
- **Purpose**: Gentle visual boundaries

---

### Dark Theme Colors (Footer, CTA)

**Dark Background**
- **Hex**: `#1a1a1a`
- **Usage**: Footer, CTA section backgrounds
- **Purpose**: Creates dramatic contrast and premium feel

**Dark Gradient**
- **Start**: `#1a1a1a`
- **End**: `#2d2d2d`
- **Usage**: CTA section background
- **Purpose**: Adds depth and visual interest

---

### Text Colors on Dark Backgrounds

**Primary Text (White)**
- **Hex**: `#ffffff`
- **Opacity**: 100%
- **Usage**: Headings on dark backgrounds

**Secondary Text (Light Gray)**
- **Hex**: `#ffffff`
- **Opacity**: 80% (`rgba(255, 255, 255, 0.8)`)
- **Usage**: Body text on dark backgrounds

**Muted Text**
- **Hex**: `#ffffff`
- **Opacity**: 60-70% (`rgba(255, 255, 255, 0.6)`)
- **Usage**: Copyright, legal links, placeholder text

---

## 📝 Typography

### Font Families

**Heading Font: Outfit**
- **Type**: Geometric Sans-Serif
- **Weights Used**: 500 (Medium), 700 (Bold)
- **Google Fonts**: `family=Outfit:wght@500;700`
- **Character**: Modern, clean, slightly geometric
- **Usage**: 
  - H1, H2, H3, H4
  - Logo
  - Section taglines
  - Button text

**Body Font: Inter**
- **Type**: Humanist Sans-Serif
- **Weights Used**: 400 (Regular), 500 (Medium), 600 (Semi-Bold)
- **Google Fonts**: `family=Inter:wght@400;500;600`
- **Character**: Highly legible, neutral, professional
- **Usage**:
  - Paragraphs
  - Navigation links
  - Form inputs
  - All body text

---

### Font Sizes

**Desktop:**
```css
Hero H1:        clamp(3.5rem, 6vw, 6rem)    /* 56-96px */
Section H2:     2.5rem                       /* 40px */
Card H3:        1.25rem                      /* 20px */
Body Text:      1rem                         /* 16px */
Small Text:     0.9rem                       /* 14.4px */
```

**Mobile:**
```css
Hero H1:        2.5rem                       /* 40px */
Section H2:     2rem                         /* 32px */
Body Text:      1rem                         /* 16px */
```

---

### Font Weights

- **700 (Bold)**: Main headings, logo
- **600 (Semi-Bold)**: Subheadings, important text
- **500 (Medium)**: Navigation, buttons
- **400 (Regular)**: Body text, descriptions

---

### Line Heights

- **Headings**: 1.1-1.2 (tight for impact)
- **Body Text**: 1.6 (comfortable reading)
- **Small Text**: 1.5

---

## 🔤 Google Fonts Implementation

### HTML Import (in `<head>`)
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Outfit:wght@500;700&display=swap" rel="stylesheet">
```

### CSS Variables
```css
:root {
    /* Colors */
    --primary: #111111;
    --secondary: #666666;
    --accent: #d4a373;
    --bg-light: #f9f9f9;
    --bg-white: #ffffff;
    --border-color: #e5e5e5;
    
    /* Fonts */
    --font-heading: 'Outfit', sans-serif;
    --font-body: 'Inter', sans-serif;
}
```

---

## 🎯 Usage Guidelines

### When to Use Each Color

**Primary (#111111)**
- ✅ Main headings
- ✅ Primary buttons
- ✅ Navigation text (scrolled state)
- ✅ Important icons
- ❌ Large blocks of text (use secondary instead)

**Secondary (#666666)**
- ✅ Body paragraphs
- ✅ Descriptions
- ✅ Secondary information
- ✅ Captions

**Accent (#d4a373)**
- ✅ Hover states (optional)
- ✅ Special highlights
- ❌ Primary CTAs (too subtle)
- ❌ Overuse (loses impact)

**White (#ffffff)**
- ✅ Main background
- ✅ Card backgrounds
- ✅ Button backgrounds (inverted style)
- ✅ Text on dark backgrounds

**Off-White (#f9f9f9)**
- ✅ Alternate section backgrounds
- ✅ Creates rhythm and separation
- ❌ Text color (too low contrast)

---

## ♿ Accessibility

### Contrast Ratios (WCAG 2.1)

| Combination | Ratio | Grade | Use Case |
|-------------|-------|-------|----------|
| #111111 on #ffffff | 18.6:1 | AAA | Body text, headings |
| #666666 on #ffffff | 5.7:1 | AA | Body text |
| #ffffff on #1a1a1a | 19.4:1 | AAA | Dark theme text |
| rgba(255,255,255,0.8) on #1a1a1a | 15.5:1 | AAA | Dark theme body |

All combinations meet or exceed WCAG AA standards (4.5:1 for normal text).

---

## 🎨 Design Philosophy

### Why This Palette?

1. **Minimalist**: Limited color palette focuses attention on content
2. **Timeless**: Black, white, and gray never go out of style
3. **Premium**: High contrast creates luxury feel
4. **Versatile**: Works for various product types
5. **Professional**: Suitable for serious ecommerce

### Why These Fonts?

**Outfit (Headings)**
- Modern geometric design matches minimalist aesthetic
- Strong character without being decorative
- Excellent at large sizes

**Inter (Body)**
- Designed specifically for screens
- Exceptional legibility at all sizes
- Neutral enough to not distract from content
- Wide language support

---

## 📱 Responsive Considerations

- Font sizes use `clamp()` for fluid scaling
- Line heights optimized for mobile reading
- Touch targets minimum 44x44px
- Sufficient spacing between interactive elements

---

## 🔄 Consistency Rules

1. **Always use CSS variables** - Never hardcode colors
2. **Maintain hierarchy** - H1 > H2 > H3 in size
3. **Limit font weights** - Don't use all available weights
4. **Test contrast** - Use tools like WebAIM Contrast Checker
5. **Mobile first** - Ensure readability on small screens

---

## 🛠️ Tools & Resources

- **Color Contrast Checker**: https://webaim.org/resources/contrastchecker/
- **Google Fonts**: https://fonts.google.com/
- **Coolors Palette**: https://coolors.co/111111-666666-d4a373-f9f9f9-ffffff
- **Type Scale Calculator**: https://type-scale.com/

---

*Last Updated: December 24, 2024*
*Version: 1.0*
