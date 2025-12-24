# Animation Guide
## Luxe Ecommerce Website

---

## 🎬 Implemented Animations

### 1. **Button Hover Effects**

#### Primary Button
- **Lift Effect**: Translates up 2px on hover
- **Shadow**: Adds depth with box-shadow
- **Ripple Effect**: Circular ripple expands from center
- **Active State**: Returns to original position on click

```css
.btn-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
}
```

#### Outline Buttons
- Same lift and shadow effects
- Background fill animation
- Color inversion on hover

---

### 2. **Section Fade-In on Scroll**

#### Reveal Animation
- **Trigger**: Elements with `.reveal` class
- **Effect**: Fade in + slide up (40px)
- **Timing**: 1s cubic-bezier easing
- **Stagger**: 50ms delay between elements

```javascript
// Automatically activates when element is 100px from viewport
revealOnScroll();
```

**Usage**: Add `class="reveal"` to any element you want to animate on scroll.

---

### 3. **Card Hover Lift Effect**

#### Service Cards
```css
.service-item:hover {
    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.08);
    transform: translateY(-10px);
}
```

#### Product Cards
- Image zoom on hover (scale 1.05)
- "Add to Cart" button slides up from bottom
- Smooth 0.5s transition

```css
.product-card:hover .product-img img {
    transform: scale(1.05);
}
```

---

### 4. **Smooth Scrolling**

#### Native CSS Smooth Scroll
```css
html {
    scroll-behavior: smooth;
}
```

#### JavaScript Enhanced Scroll
- Accounts for fixed header (80px offset)
- Smooth animation to target section
- Works with all anchor links

```javascript
window.scrollTo({
    top: offsetPosition,
    behavior: "smooth"
});
```

---

## 🎯 Additional Animations

### 5. **Navigation Animations**

#### Sticky Navbar
- Transitions from transparent to solid white
- Text color changes from white to black
- Smooth 0.3s transition

#### Underline Effect
```css
.nav-links a::after {
    transform: scaleX(0);
    transform-origin: right;
}

.nav-links a:hover::after {
    transform: scaleX(1);
    transform-origin: left;
}
```

#### Mobile Menu
- Slides in from right (300px width)
- Full-height drawer
- Body scroll lock when open
- Hamburger icon transforms to X

---

### 6. **Cart Badge Pulse**

Triggers when item is added to cart:

```css
@keyframes pulse {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.3); }
}
```

**Duration**: 600ms
**Trigger**: JavaScript adds `.pulse` class

---

### 7. **Parallax Hero Background**

Subtle parallax effect on hero section:

```javascript
hero.style.backgroundPositionY = `${scrolled * 0.5}px`;
```

**Speed**: 0.5x scroll speed
**Effect**: Creates depth perception

---

### 8. **Form Submission Animation**

```javascript
submitBtn.innerText = 'Sending...';  // Loading state
// After 1.5s
submitBtn.innerText = '✓ Sent!';     // Success state
submitBtn.style.backgroundColor = '#00C853';
```

**States**:
1. Default
2. Loading (disabled)
3. Success (green checkmark)
4. Reset after 2s

---

### 9. **Social Icons Hover**

```css
.social-links a:hover {
    background-color: var(--bg-white);
    color: var(--primary);
    transform: translateY(-3px);
}
```

**Effect**: Lift + color inversion

---

### 10. **Active Navigation Highlighting**

Automatically highlights current section in navigation:

```javascript
// Updates active link based on scroll position
navLinksItems.forEach(link => {
    if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
    }
});
```

---

## 📚 Available Keyframe Animations

### Fade In
```css
@keyframes fadeIn {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
}
```

### Slide In Left
```css
@keyframes slideInLeft {
    from { opacity: 0; transform: translateX(-50px); }
    to { opacity: 1; transform: translateX(0); }
}
```

### Slide In Right
```css
@keyframes slideInRight {
    from { opacity: 0; transform: translateX(50px); }
    to { opacity: 1; transform: translateX(0); }
}
```

### Scale In
```css
@keyframes scaleIn {
    from { opacity: 0; transform: scale(0.9); }
    to { opacity: 1; transform: scale(1); }
}
```

### Float (for icons)
```css
@keyframes float {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-10px); }
}
```

### Shimmer (loading effect)
```css
@keyframes shimmer {
    0% { background-position: -1000px 0; }
    100% { background-position: 1000px 0; }
}
```

### Spin (loading spinner)
```css
@keyframes spin {
    to { transform: rotate(360deg); }
}
```

---

## 🎨 Timing Functions

### Cubic Bezier Curves Used

| Animation | Timing Function | Feel |
|-----------|----------------|------|
| Buttons | `cubic-bezier(0.165, 0.84, 0.44, 1)` | Smooth ease-out |
| Reveal | `cubic-bezier(0.165, 0.84, 0.44, 1)` | Natural entrance |
| Nav Underline | `cubic-bezier(0.645, 0.045, 0.355, 1)` | Snappy |
| Mobile Menu | `cubic-bezier(0.77, 0.2, 0.05, 1.0)` | Drawer slide |

---

## 🚀 Performance Tips

### CSS Animations
✅ **Use**: `transform` and `opacity` (GPU accelerated)
❌ **Avoid**: `width`, `height`, `top`, `left` (causes reflow)

### JavaScript Animations
- Use `requestAnimationFrame` for smooth 60fps
- Debounce scroll events
- Use Intersection Observer for scroll-triggered animations

### Lazy Loading
```javascript
const imageObserver = new IntersectionObserver((entries) => {
    // Load images only when visible
});
```

---

## 📱 Responsive Behavior

### Mobile Adjustments
- Reduced animation distances (40px → 20px)
- Faster transitions on touch devices
- Simplified hover states (tap-based)

### Reduced Motion
Consider adding for accessibility:

```css
@media (prefers-reduced-motion: reduce) {
    * {
        animation-duration: 0.01ms !important;
        transition-duration: 0.01ms !important;
    }
}
```

---

## 🛠️ How to Use

### Add Scroll Reveal to Any Element
```html
<div class="reveal">
    <!-- Content will fade in on scroll -->
</div>
```

### Apply Custom Animation
```html
<div style="animation: fadeIn 1s ease-out;">
    <!-- Content fades in immediately -->
</div>
```

### Trigger Animation on Click
```javascript
element.addEventListener('click', () => {
    element.classList.add('pulse');
    setTimeout(() => element.classList.remove('pulse'), 600);
});
```

---

## 🎯 Animation Checklist

- [x] Button hover effects with lift and shadow
- [x] Section fade-in on scroll with stagger
- [x] Card hover lift effect
- [x] Smooth scrolling (CSS + JS)
- [x] Navigation underline animation
- [x] Mobile menu slide-in
- [x] Cart badge pulse
- [x] Parallax hero background
- [x] Form submission states
- [x] Social icon hover effects
- [x] Active navigation highlighting
- [x] Product image zoom
- [x] Add to cart button slide-up

---

## 📊 Performance Metrics

**Target**:
- First Contentful Paint: < 1.5s
- Time to Interactive: < 3.5s
- Animation Frame Rate: 60fps

**Optimizations**:
- Hardware-accelerated transforms
- Debounced scroll listeners
- Lazy loading images
- Minimal repaints/reflows

---

*Last Updated: December 24, 2024*
*Version: 1.0*
