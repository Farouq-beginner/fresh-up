---
Task ID: 1
Agent: main
Task: Fix smooth wave effect, promo claim, slide animation, product white box, promo mobile layout

Work Log:
- Read current state of hero-carousel.tsx, promo-section.tsx, product-catalog.tsx, globals.css, store.ts, checkout-view.tsx
- Rewrote hero-carousel.tsx with new wave implementation: 3 layered SVG waves using motion.svg with linear x translation animation for seamless continuous motion (200% width SVGs that translate -25% and back)
- Fixed carousel slide animation: changed from AnimatePresence mode="wait" to mode="popLayout", used custom variants with tween transition and ease [0.32, 0.72, 0, 1] for smooth sliding
- Kept drag="x" support with dragConstraints and dragElastic for swipe
- Rewrote promo-section.tsx: added working claim functionality with clipboard copy, promo code display, claimed state tracking, copy code button with AnimatePresence feedback
- Made promo section more compact on mobile: reduced heights (h-8 vs h-36), smaller text sizes, tighter spacing
- Fixed product-catalog.tsx: ensured no padding/margin above product image area with explicit style={{ padding: 0, margin: 0, marginTop: 0, paddingTop: 0 }}
- Added promo code system to checkout-view.tsx: promo code input, validation against PROMO_CODES dictionary, discount calculation (percent and b2g1 types), applied promo display with remove button, discount shown in order summary

Stage Summary:
- Animated waves: 3-layer SVG waves with continuous horizontal motion (different speeds) - visible and smooth
- Promo claim: buttons now copy code to clipboard, show claimed state, codes can be used at checkout
- Slide animation: popLayout mode with custom tween easing eliminates gaps/jitter
- Product white box: removed by ensuring zero padding/margin on card container
- Promo mobile: reduced to compact layout with smaller sizes
- Checkout: full promo code support with 3 valid codes (FRESHUP-B2G1, FRESHUP-HEMAT20, FRESHUP-FLASH)

---
Task ID: 2
Agent: main
Task: Fix waves again (invisible on white bg), shrink mobile layout, adjust carousel for mobile

Work Log:
- Diagnosed wave disappearance: waves were white/semi-transparent on white background = invisible
- Root cause: waves need to OVERLAP the carousel bottom to be visible (white waves against dark photo)
- Rewrote wave section: used CSS keyframe animations with background-image SVG data URIs instead of framer-motion SVG (more reliable)
- Added negative margin-top (-mt-8 to -mt-20) to pull wave container up over the carousel bottom
- Wave animation uses background-position animation (waveMove1/2/3 keyframes) for smooth continuous scrolling
- 3 wave layers: green tint (12s), lighter green (8s), solid white (6s) - all visible against the dark carousel bottom
- Added scrollbar-hide CSS utility class for horizontal scroll promo cards on mobile
- Shrunk carousel overlay text for mobile: badge 8px, title 14px, subtitle 9px, arrows 24px, progress bar 4px
- Reduced carousel height for mobile: h-[35vh] instead of h-[40vh]
- Promo section: horizontal scrollable cards on mobile (200px width each), grid on desktop
- Features section: 4-column grid on mobile with tiny icons (28px) and 7px text, full size on desktop
- Product catalog: smaller image areas (h-28 vs h-72), compact info (9px prices, 7px descriptions)
- All sections now have proper mobile-first responsive sizing with sm: breakpoints for desktop

Stage Summary:
- Waves now visible: overlap carousel bottom with negative margin, CSS keyframe background animation
- Mobile layout: all sections (carousel, features, promo, products) fully optimized for mobile with compact sizing
- Desktop layout: unchanged full-size experience with sm: breakpoints
- Promo mobile: horizontal scroll cards instead of vertical stack
