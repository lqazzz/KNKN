# Background Components Guide

## Available Animated Backgrounds

Your RecruiterAI platform now includes **two beautiful animated background components** with smooth, eye-catching effects.

### 1. EnhancedAnimatedBackground (Current - Recommended)

**Features:**
- Animated grid pattern that flows smoothly across the screen
- 3 large floating gradient blobs with slow, organic motion
- 1 accent pulsing orb for visual interest
- Radial gradient overlay that fades toward edges
- Blue and purple color scheme matching brand colors
- CPU-optimized animations

**Visual Effects:**
- Grid slides continuously (30s loop)
- Blobs float in different patterns (15-20s loops)
- Accent orb pulses gently (4s loop)
- Multiple opacity and scale animations

**Performance:**
- Uses CSS keyframe animations (GPU accelerated)
- Fixed positioning (no layout reflow)
- Z-index: -20 (stays behind all content)

### 2. AnimatedBackground (Alternative)

**Features:**
- Simpler animated grid pattern
- 3 floating gradient orbs with vertical float motion
- Uses Tailwind animate-pulse for accents
- Cleaner, more minimal aesthetic
- Faster rendering for lower-end devices

**Visual Effects:**
- Grid slides with SVG background
- Orbs float with custom animation (8-12s loops)
- Pulse effect on larger orbs
- Shimmer animations available

## Implementation

### Currently Active (in layout.tsx):
```tsx
<EnhancedAnimatedBackground />
```

### To Switch to Alternative:
```tsx
import { AnimatedBackground } from '@/components/AnimatedBackground'

// In layout.tsx
<AnimatedBackground />
```

## Customization Options

### Change Animation Speed
Edit keyframes in the component - adjust animation duration (e.g., "15s" → "10s")

### Change Colors
Edit gradient colors in style jsx:
```tsx
// Change from blue/purple to other colors
rgba(59, 130, 246, 0.2)    // Blue - change 59, 130, 246
rgba(139, 92, 246, 0.15)   // Purple - change 139, 92, 246
```

### Adjust Opacity
Change opacity values (0.1-0.5 recommended):
```tsx
background: 'radial-gradient(circle, rgba(59, 130, 246, 0.2) ...'
                                                        ^^^
                                                    Change this
```

### Add/Remove Elements
- Add more `<div>` elements with different `animation` values
- Remove floating blobs by deleting their `<div>` blocks
- Modify grid size by changing `backgroundSize: '80px 80px'`

## Features Applied To

The animated background appears on:
- ✓ All public pages (landing, features, pricing, etc.)
- ✓ Auth pages (login, register, forgot password)
- ✓ Demo page
- ✓ Dashboard (protected pages)
- ✓ Blog, About, Contact pages

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- CSS keyframe animations
- GPU acceleration enabled
- Graceful degradation on older browsers (animations may be slower)

## Performance Metrics

- **TTFB**: No impact (CSS-based)
- **LCP**: No impact (background is non-blocking)
- **CLS**: No impact (fixed, non-interactive)
- **FID**: Minimal impact (no JavaScript event listeners)

The animated background uses pure CSS animations with hardware acceleration, making it lightweight and performant across all devices.
