# Accessibility Guide

## Overview
Ensuring the JU Software Engineering Portal is accessible to all users, including those with disabilities.

## WCAG 2.1 Compliance

We aim for **WCAG 2.1 Level AA** compliance.

### Four Principles (POUR)

1. **Perceivable** - Information must be presentable to users in ways they can perceive
2. **Operable** - Interface components must be operable
3. **Understandable** - Information and operation must be understandable
4. **Robust** - Content must be robust enough for assistive technologies

## Implementation Guidelines

### 1. Semantic HTML

Use proper HTML5 semantic elements for better screen reader support and SEO.

### 2. ARIA Labels and Roles

Add proper ARIA attributes for dynamic content and interactive elements.

### 3. Keyboard Navigation

All interactive elements must be keyboard accessible with Tab, Enter, Escape, and Arrow keys.

### 4. Color Contrast

Ensure sufficient color contrast ratios:
- Normal text: 4.5:1 minimum
- Large text: 3:1 minimum

### 5. Focus Indicators

Provide visible focus indicators for keyboard navigation.

### 6. Form Accessibility

Use proper labels, error messages, and fieldsets for forms.

### 7. Alternative Text

Provide descriptive alt text for informative images.

### 8. Responsive Text

Allow text zoom up to 200% without loss of functionality.

### 9. Skip Links

Provide skip navigation links for screen reader users.

### 10. Screen Reader Announcements

Announce dynamic content changes to screen readers.

## Testing Checklist

- [ ] All functionality available via keyboard
- [ ] Focus order is logical and visible
- [ ] Form inputs have associated labels
- [ ] Color contrast meets WCAG AA standards
- [ ] Images have appropriate alt text
- [ ] ARIA labels used correctly
- [ ] Screen reader tested
- [ ] Zoom tested up to 200%

## Tools for Testing

- axe DevTools
- WAVE
- Lighthouse
- NVDA / JAWS / VoiceOver

## Resources

- WCAG 2.1 Guidelines
- MDN Accessibility Guide
- A11y Project Checklist
