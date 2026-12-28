# React Bits (pinned TS + Tailwind sources)

Copied from [DavidHDev/react-bits](https://github.com/DavidHDev/react-bits) `src/ts-tailwind/` (same pins as `immigration-app/src/components/reactbits/`) on 28 Dec 2026.

| File | Upstream path |
| --- | --- |
| `BlurText.tsx` | `TextAnimations/BlurText` |
| `Silk.tsx` | `Backgrounds/Silk` |
| `AnimatedContent.tsx` | `Animations/AnimatedContent` |
| `SplitText.tsx` | `TextAnimations/SplitText` |

`BlurText.tsx` has two additive props (`as`, `italicWords`) used by the immigration landing page. Spotlight on static pages is a non-destructive overlay (`src/islands/Spotlight.tsx`), not the full `SpotlightCard` wrapper.
