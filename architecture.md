# Architecture — Nairobi CareBridge Hospital

## Stack
React 19 + Vite (client/src), Tailwind CSS v4, Express + tRPC server, Drizzle ORM + MySQL (managed DB). Single-page site at `/` with anchor sections; appointment form posts via tRPC `appointments.create` → DB row + reference code (CB-XXXXXX). Static content (departments, doctors, testimonials) in `client/src/data/content.ts`.

## Design (confirmed blueprint: calm, trustworthy blue-and-teal)
- **Movement:** Editorial care-journal — generous whitespace, arched imagery, bridge-arc motif ("CareBridge" = bridging patients to healing).
- **Principles:** Calm confidence; one clear action per section; human faces over stock abstractions; numbers that build trust.
- **Color:** Deep hospital blue #0b5ed7 → teal #14b8a6 gradient (from original artifact), soft ice background #f2f8ff, ink #1f2937. Ownable signature: bridge-teal gradient.
- **Layout:** Asymmetric hero (text left, arched photo right with floating stat cards), staggered department rows, horizontal doctor scroll on mobile, sticky header + sticky mobile call bar.
- **Signature elements:** (1) Bridge arc SVG connecting sections, (2) arched-top imagery, (3) ECG pulse line in emergency band.
- **Typography:** Fraunces (display serif) + Inter (body) via Google Fonts.
- **Voice:** Warm, plain, reassuring. E.g. "Care that meets you where you are." / "Book in under a minute — we confirm by phone."
- **Wordmark:** Cross-in-arch logo mark + "CareBridge" wordmark, "Nairobi Hospital" descriptor.
- **Animation:** Gentle fade-up on scroll (IntersectionObserver), subtle float on hero cards; respects prefers-reduced-motion.
