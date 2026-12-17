# 🛠️ Developer Guide: Using the New Design System

## Quick Reference for Developers

### CSS Variables Reference

#### Colors
```css
/* Use gradients for primary elements */
var(--gradient-primary)   /* Purple-Violet - Brand, main buttons */
var(--gradient-accent)    /* Pink-Red - Highlights, CTAs */
var(--gradient-success)   /* Blue-Cyan - Success states */
var(--gradient-warm)      /* Pink-Yellow - Urgency, countdown */
var(--gradient-sunset)    /* Orange-Pink - Warnings, overdue */

/* Use solid colors for text and borders */
var(--primary)      /* #667eea - Purple */
var(--accent)       /* #f5576c - Pink-Red */
var(--success)      /* #00d4aa - Teal */
var(--warning)      /* #ffb648 - Orange */
var(--danger)       /* #ff6b6b - Red */
var(--info)         /* #4facfe - Blue */
```

#### Shadows
```css
var(--shadow-sm)       /* Subtle lift */
var(--shadow)          /* Normal elevation */
var(--shadow-lg)       /* High elevation */
var(--shadow-xl)       /* Dramatic depth */
var(--shadow-colored)  /* Brand glow effect */
```

#### Border Radius
```css
var(--radius-sm)   /* 8px - Inputs, small buttons */
var(--radius)      /* 16px - Cards, general use */
var(--radius-lg)   /* 20px - Large cards, filters */
var(--radius-xl)   /* 24px - Modals */
```

#### Transitions
```css
var(--transition-fast)  /* 0.15s - Quick interactions */
var(--transition-base)  /* 0.25s - Standard transitions */
var(--transition-slow)  /* 0.4s - Dramatic effects */
```

---

## 🎨 Common Patterns

### 1. Creating a Card with Hover Effect

```html
<div class="custom-card">
  <h3>Card Title</h3>
  <p>Card content...</p>
</div>
```

```css
.custom-card {
  background: white;
  padding: 2rem;
  border-radius: var(--radius-lg);
  border: 1px solid var(--neutral-200);
  box-shadow: var(--shadow);
  transition: all var(--transition-base);
  position: relative;
  overflow: hidden;
}

/* Gradient border that appears on hover */
.custom-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 5px;
  height: 100%;
  background: var(--gradient-primary);
  transform: scaleY(0);
  transform-origin: top;
  transition: transform var(--transition-slow);
}

.custom-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-xl);
  border-color: var(--primary);
}

.custom-card:hover::before {
  transform: scaleY(1);
}
```

---

### 2. Gradient Text (Headings, Important Labels)

```html
<h2 class="gradient-text">Important Heading</h2>
```

```css
.gradient-text {
  background: var(--gradient-primary);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  font-weight: 800;
  letter-spacing: -0.02em;
}
```

---

### 3. Button with Ripple Effect

The ripple effect is already built into `.btn` class. Just use:

```html
<button class="btn btn-primary">Click Me</button>
```

Available button styles:
- `.btn-primary` - Gradient purple-violet with glow
- `.btn-secondary` - White with border, hover effects
- `.btn-success` - Gradient cyan
- `.btn-danger` - Gradient sunset
- `.btn-sm` - Smaller size variant

---

### 4. Status Badge

```html
<span class="badge badge-submitted">Submitted</span>
```

Available badges:
- `.badge-upcoming` - Purple-blue gradient
- `.badge-submitted` - Cyan gradient
- `.badge-late` - Pink-yellow gradient
- `.badge-overdue` - Sunset gradient
- `.badge-graded` - Purple gradient

All badges have:
- Gradient backgrounds
- White text
- Scale effect on hover
- Soft shadows

---

### 5. Form Input with Focus Glow

Standard inputs already have the effect:

```html
<input type="text" placeholder="Enter text...">
```

Focus state includes:
- Primary color border
- 4px outer glow (rgba ring)
- Subtle lift (translateY -1px)

---

### 6. Modal with Animation

```html
<div class="modal-overlay" id="myModal">
  <div class="modal-content">
    <div class="modal-header">
      <h3>Modal Title</h3>
      <button class="modal-close" onclick="closeModal('myModal')">&times;</button>
    </div>
    <div>
      Modal body content...
    </div>
  </div>
</div>
```

Built-in animations:
- Overlay: fadeIn (0.3s)
- Content: slideUp (0.3s)
- Backdrop blur automatically applied

---

### 7. Metric Card with Top Border Animation

```html
<div class="metric-card">
  <div class="metric-number">42</div>
  <div class="metric-label">Total Items</div>
</div>
```

Built-in effects:
- Gradient top border on hover
- Lift + scale effect
- Shadow intensifies
- Gradient text on number

---

### 8. Upload Zone

```html
<div class="upload-zone" id="dropZone">
  <p>📤 Drag & drop files here</p>
  <p><small>or click to browse</small></p>
</div>
```

Built-in effects:
- Giant emoji background (scales/rotates on hover)
- Border color change
- Background gradient shift
- Scale effect

---

## 🎬 Animation Helpers

### Loading Skeleton

```html
<div class="loading-skeleton" style="height: 100px; width: 100%;"></div>
```

Creates a shimmer effect for loading states.

### Glow on Hover

```html
<div class="custom-element glow-on-hover">
  Content with glow effect
</div>
```

Adds a gradient glow around the element on hover.

---

## 🎨 Creating Custom Gradients

If you need a new gradient for a specific element:

```css
.custom-element {
  background: linear-gradient(135deg, #startColor 0%, #endColor 100%);
}
```

**Gradient Tips**:
- Always use 135deg for consistency
- Use 0% and 100% stops for full range
- Keep gradients to 2 colors max
- Choose colors from the same family for subtlety

---

## 📐 Layout Helpers

### Fluid Grid

```html
<div class="fluid-grid">
  <div>Item 1</div>
  <div>Item 2</div>
  <div>Item 3</div>
</div>
```

```css
.fluid-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1rem;
}
```

Auto-responsive grid that adapts to screen size.

---

## 🎯 Best Practices

### DO ✅

1. **Use CSS Variables** for colors, shadows, radii
   ```css
   /* Good */
   border-radius: var(--radius-lg);
   
   /* Bad */
   border-radius: 20px;
   ```

2. **Use transform for animations** (GPU-accelerated)
   ```css
   /* Good */
   transform: translateY(-4px);
   
   /* Bad */
   top: -4px;
   ```

3. **Use gradients for primary elements**
   ```css
   /* Good */
   background: var(--gradient-primary);
   
   /* Bad */
   background: #667eea;
   ```

4. **Add transitions to interactive elements**
   ```css
   /* Good */
   transition: all var(--transition-base);
   
   /* Bad */
   /* No transition */
   ```

### DON'T ❌

1. **Don't use layout properties in animations**
   ```css
   /* Bad */
   transition: width 0.3s;  /* Triggers reflow */
   
   /* Good */
   transition: transform 0.3s;  /* GPU-accelerated */
   ```

2. **Don't hardcode colors**
   ```css
   /* Bad */
   color: #667eea;
   
   /* Good */
   color: var(--primary);
   ```

3. **Don't skip hover states**
   ```css
   /* Bad */
   .btn { background: blue; }
   
   /* Good */
   .btn { 
     background: var(--gradient-primary);
     transition: all var(--transition-base);
   }
   .btn:hover { 
     transform: translateY(-2px);
     box-shadow: var(--shadow-lg);
   }
   ```

4. **Don't mix animation durations randomly**
   ```css
   /* Bad */
   transition: all 0.3s, color 0.5s, transform 0.2s;
   
   /* Good */
   transition: all var(--transition-base);
   ```

---

## 🎨 Color Hierarchy Rules

1. **Gradient Primary** → Brand identity, main CTAs, headings
2. **Gradient Accent** → Special highlights, premium features
3. **Gradient Success** → Positive actions, confirmations
4. **Gradient Warm** → Urgency, time-sensitive items
5. **Gradient Sunset** → Warnings, critical alerts
6. **Solid Colors** → Text, borders, backgrounds

---

## 🔧 Debugging Tips

### Check if gradient is applied
```javascript
const el = document.querySelector('.my-element');
const styles = window.getComputedStyle(el);
console.log(styles.background); // Should show gradient
```

### Check if animation is running
```javascript
const el = document.querySelector('.animated-element');
console.log(el.getAnimations()); // Shows active animations
```

### Force reflow (if animations stuck)
```javascript
element.offsetHeight; // Triggers reflow
```

---

## 📱 Responsive Breakpoints

The design system is already responsive, but if you need custom breakpoints:

```css
/* Tablet and below (< 1024px) */
@media (max-width: 1023px) {
  /* Tablet styles */
}

/* Mobile (< 768px) */
@media (max-width: 767px) {
  /* Mobile styles */
}

/* Small mobile (<= 380px) */
@media (max-width: 380px) {
  /* Small mobile styles */
}
```

---

## 🚀 Performance Tips

1. **Use `will-change` for heavy animations**
   ```css
   .heavy-animation {
     will-change: transform;
   }
   ```

2. **Debounce scroll/resize events**
   ```javascript
   let timeout;
   window.addEventListener('scroll', () => {
     clearTimeout(timeout);
     timeout = setTimeout(() => {
       // Your code
     }, 100);
   });
   ```

3. **Use `contain` for isolated components**
   ```css
   .isolated-component {
     contain: layout style paint;
   }
   ```

---

## 🎉 Quick Wins

Need to make something look good fast? Use these classes:

```html
<!-- Instant premium card -->
<div class="assignment-card">...</div>

<!-- Eye-catching button -->
<button class="btn btn-primary">Action</button>

<!-- Professional metric -->
<div class="metric-card">
  <div class="metric-number">42</div>
  <div class="metric-label">Label</div>
</div>

<!-- Status indicator -->
<span class="badge badge-success">Active</span>

<!-- Beautiful input -->
<input type="text" placeholder="Type here...">

<!-- Gradient heading -->
<h2 style="background: var(--gradient-primary); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">
  Heading
</h2>
```

---

## 🎨 Customization Examples

### Custom Card Style
```css
.custom-premium-card {
  background: white;
  padding: 2rem;
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-xl);
  border: 1px solid var(--neutral-200);
  position: relative;
  overflow: hidden;
}

.custom-premium-card::after {
  content: '';
  position: absolute;
  top: 0;
  right: 0;
  width: 150px;
  height: 150px;
  background: var(--gradient-accent);
  border-radius: 50%;
  opacity: 0.1;
  filter: blur(60px);
}
```

### Custom Button Variant
```css
.btn-custom {
  background: linear-gradient(135deg, #00c6ff 0%, #0072ff 100%);
  color: white;
  padding: 0.65rem 1.4rem;
  border-radius: var(--radius-sm);
  font-weight: 700;
  transition: all var(--transition-base);
  box-shadow: 0 8px 24px rgba(0, 114, 255, 0.3);
}

.btn-custom:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 32px rgba(0, 114, 255, 0.4);
}
```

---

## 📚 Additional Resources

- **CSS Variables Reference**: Check `:root` in `style.css`
- **Animation Keyframes**: Search for `@keyframes` in `style.css`
- **Existing Components**: Browse through `style.css` for `.btn`, `.card`, `.badge` classes

---

## 🎯 Summary

The new design system provides:
- **6 gradient palettes** for different contexts
- **5 shadow levels** for depth hierarchy
- **4 border-radius sizes** for consistency
- **3 transition speeds** for timing
- **9 custom animations** ready to use
- **15+ interactive components** with built-in effects

**Philosophy**: "Make everything hover-able, everything gradient-able, everything delightful." ✨

Happy coding! 🚀
