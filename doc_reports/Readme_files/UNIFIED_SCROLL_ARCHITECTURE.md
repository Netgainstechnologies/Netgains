# Unified Scroll Architecture - Documentation

## Overview
This document explains the unified scroll architecture that ensures both desktop and mobile use native browser scrolling with a viewport-level sticky header.

## Key Principles

### 1. Native Browser Scrolling
- **html/body are the ONLY scroll containers**
- No inner scroll containers (no `height: 100vh` + `overflow-y: auto` wrappers)
- All content flows naturally in the document
- Anchor navigation works automatically

### 2. Viewport-Level Sticky Header
- **Mobile (< 768px)**: Uses `position: fixed` for better reliability
- **Desktop (≥ 768px)**: Uses `position: sticky` for natural behavior
- Header is placed outside any scrollable wrapper
- Header sticks to viewport, not to any inner container

### 3. No Scroll Containers
- `#root` has `overflow-y: visible` (not auto/scroll)
- `.min-h-screen` wrappers have `overflow: visible`
- All `section` elements have `overflow-y: visible`
- Only horizontal overflow is hidden (`overflow-x: hidden`)

## Architecture

```
html (overflow-y: auto) ← PRIMARY SCROLL CONTAINER
└── body (overflow-y: auto)
    └── #root (overflow-y: visible) ← NO SCROLLING
        └── Page wrapper (overflow: visible) ← NO SCROLLING
            ├── Header (position: sticky/fixed) ← VIEWPORT-LEVEL
            └── Content (natural flow) ← NO SCROLLING
                ├── Section 1 (overflow-y: visible)
                ├── Section 2 (overflow-y: visible)
                └── Section 3 (overflow-y: visible)
```

## CSS Files

### `/src/styles/mobile-fix.css`
**Primary scroll architecture file**

Key rules:
- `html { overflow-y: auto; scroll-behavior: smooth; scroll-padding-top: 80px; }`
- `body { overflow-y: auto; }`
- `#root { overflow-y: visible; }` ← CRITICAL
- Mobile: `header { position: fixed; }` + `body { padding-top: 72px; }`
- Desktop: `header { position: sticky; }`

### `/src/styles/layout.css`
**Supplementary rules**

Key rules:
- `section[id] { scroll-margin-top: 80px; }` ← Anchor navigation
- Landing page section fixes (prevent inner scrolling)
- Radix UI scroll lock fix

## Header Positioning

### Mobile (< 768px)
```css
header {
  position: fixed !important;
  top: 0 !important;
  z-index: 9999 !important;
}

body {
  padding-top: 72px !important; /* Prevent content from hiding under fixed header */
}

html {
  scroll-padding-top: 72px !important; /* Anchor navigation offset */
}
```

### Desktop (≥ 768px)
```css
header {
  position: sticky !important;
  top: 0 !important;
  z-index: 9999 !important;
}

html {
  scroll-padding-top: 80px !important; /* Anchor navigation offset */
}
```

## Anchor Navigation

All anchor links (`href="#section-id"`) work automatically because:

1. **Browser window is the scroll container** (not an inner div)
2. **scroll-padding-top** accounts for the sticky header
3. **scroll-margin-top** on sections prevents them from hiding under the header
4. **scroll-behavior: smooth** on html element enables smooth scrolling

Example:
```html
<!-- Hero button with anchor link -->
<Button onClick={() => window.location.hash = '#pricing'}>
  See Pricing
</Button>

<!-- Or using standard anchor -->
<a href="#pricing">See Pricing</a>

<!-- Target section -->
<section id="pricing">
  <!-- Content -->
</section>
```

The browser automatically:
- Scrolls the window to the section
- Offsets by `scroll-padding-top` (72px mobile, 80px desktop)
- Animates smoothly due to `scroll-behavior: smooth`

## Component Structure

### MobileScrollWrapper
```tsx
export function MobileScrollWrapper({ header, children }: MobileScrollWrapperProps) {
  return (
    <>
      {header}
      {children}
    </>
  );
}
```

**No wrapper divs with height/overflow constraints!**

### Page Structure
```tsx
export function SomePage({ onNavigate }: PageProps) {
  return (
    <MobileScrollWrapper
      header={<Header onNavigate={onNavigate} />}
    >
      <div className="min-h-screen bg-white"> {/* overflow: visible */}
        <Section1 />
        <Section2 id="pricing" /> {/* Anchor target */}
        <Section3 />
      </div>
    </MobileScrollWrapper>
  );
}
```

## Troubleshooting

### Issue: Header not sticky in production
**Cause**: Inner scroll container intercepting sticky behavior
**Fix**: Ensure no parent has `overflow-y: auto/scroll/hidden` and `height: 100vh`

### Issue: Anchor links don't work
**Cause**: Inner scroll container instead of window scrolling
**Fix**: Verify `html/body` are scroll containers, not `#root` or wrappers

### Issue: Content hides under header on mobile
**Cause**: Missing body padding for fixed header
**Fix**: Add `body { padding-top: 72px; }` on mobile

### Issue: Sections overlap header when navigating
**Cause**: Missing scroll-margin or scroll-padding
**Fix**: Add `scroll-margin-top` to sections and `scroll-padding-top` to html

## Testing Checklist

- [ ] Desktop: Header sticks to viewport top when scrolling
- [ ] Mobile: Header fixed at viewport top (doesn't scroll away)
- [ ] Desktop: Anchor links scroll to correct position (not hidden under header)
- [ ] Mobile: Anchor links scroll to correct position (not hidden under header)
- [ ] Desktop: No horizontal scroll
- [ ] Mobile: No horizontal scroll
- [ ] Desktop: Smooth scroll animation on anchor navigation
- [ ] Mobile: Smooth scroll animation on anchor navigation
- [ ] All pages: Window scrollbar visible (not hidden inner scrollbar)
- [ ] Published site: Same behavior as Figma preview

## Key Rules to Remember

1. ✅ **DO** use `html/body` as scroll containers
2. ✅ **DO** use `overflow-y: visible` on all wrappers
3. ✅ **DO** place header outside any scrollable container
4. ✅ **DO** use `scroll-padding-top` on html for anchor offset
5. ✅ **DO** use `scroll-margin-top` on section IDs

6. ❌ **DON'T** create wrappers with `height: 100vh` + `overflow-y: auto`
7. ❌ **DON'T** use `overflow: hidden` on html/body
8. ❌ **DON'T** nest scrollable containers
9. ❌ **DON'T** use `scrollIntoView()` when default anchor works
10. ❌ **DON'T** add height constraints that create inner scrolling

## Browser Compatibility

This architecture is tested and works on:
- ✅ Chrome/Edge (desktop & mobile)
- ✅ Firefox (desktop & mobile)
- ✅ Safari (desktop & iOS)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile, Samsung Internet)

The use of `position: fixed` on mobile (instead of `sticky`) ensures maximum compatibility with mobile browsers that have inconsistent sticky support.
