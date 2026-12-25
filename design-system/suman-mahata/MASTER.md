# Design System — Suman Mahata Portfolio

Source: `ui-ux-pro-max` skill search results (read-only queries), adapted to user constraints.

## Verified skill results
| Category | Result |
|---|---|
| Style | Brutalism — stark, high contrast, visible borders, asymmetric, anti-design |
| Typography | "Sports/Fitness" pairing — Barlow Condensed (heading) + Barlow (body) |
| Color | "Fitness/Gym App" palette — #F97316 energy orange, #FB923C, #22C55E, dark bg, #F8FAFC text |
| Motion | Stagger List (adapted down — user forbids over-animation) |
| A11y priority | Contrast 4.5:1, alt text, keyboard nav, visible focus, 44px touch targets |

## User overrides (hard rules)
- **No AI-generated look**: no gradients, no glassmorphism, no glow, no stock photos, no fake content, no emoji icons, no template layout, no excessive animation.
- Dark only. Flat surfaces + hairline borders. Orange is the only CTA colour.
- Only Suman Mahata's own 4 photos. Real facts only (Jhargram, 100 kg bench @16, 693K reel views, 314 posts, both real Instagram handles).
- English headlines + small Bengali lines. No testimonials — "By the numbers" instead.

## Tokens
See `tokens.css`. Generated manually because the skill's `--persist` step needs `os.link`, unavailable on Android/Termux.

## Never
- Purple/blue gradient, blur backdrop, neon shadow, lorem ipsum, fake quotes, Unsplash faces, GSAP/parallax scroll-scrub.
