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
