# Design System

## Purpose

Task 04 uses native CSS and a mobile-first responsive layout. The approved visual direction is a minimal interface with a purple accent, neutral surfaces, and custom SVG illustrations for game moves.

The CSS is the source of truth for implemented values. This document records the rules for extending it without introducing arbitrary sizes or unnecessary abstractions.

## CSS Architecture

Styles are loaded through `source/index.css` in the following cascade layer order:

```css
@layer reset, tokens, base, layout, components, game;
```

All style files are in `source/appearance/styles/`.

- `reset.css`: normalize browser defaults and establish the box model.
- `tokens.css`: foundation values, semantic roles, and responsive sizing decisions.
- `base.css`: document-level typography and colors.
- `layout.css`: application shell (including header and footer presentation), containers, groups, and responsive arrangement.
- `components.css`: reusable controls and their interaction states.
- `game.css`: game-specific typography, illustrations, and card appearance, including internal layout.

A layout container controls the arrangement of its children. A component controls its own internal presentation. For example, `.game-moves` arranges cards, whereas `.game-move` arranges an image and its label. Do not classify rules solely by individual CSS properties.

### Naming Conventions

Use lowercase kebab-case class names that describe functional responsibility rather than visual appearance or the full DOM path. Use `app-` for the application shell and `game-` for game-specific elements, including move selection. Reusable controls keep generic names.

- Application shell: `.app-header`, `.app-title`, `.app-content`, `.app-footer`.
- Game area: `.game`, `.game-heading`, `.game-mode`, `.game-title`, `.game-moves`, `.game-move`, `.game-move-image`.
- Common controls: `.button`, `.button-icon-only`.

Semantic token names follow the same roles, for example `--font-size-app-title`, `--font-size-game-title`, and `--size-game-move-width`. Keep the base control and its specialized class separate: `className="button game-move"`.

### Selector Structure

Prefer flat, single-class selectors. The class name provides context without repeating the DOM hierarchy. Avoid ancestor chains, unnecessary specificity, and `!important` overrides. Use CSS nesting only when it makes closely related states or modifiers clearer; nesting is not required.

Keep containers that have a semantic, layout, or functional responsibility. Do not add wrappers solely to make CSS selectors more specific.

## Foundation Tokens

Use the existing scales before adding a new value.

### Typography

- Font family: system-ui, sans-serif.
- Font sizes: 0.75, 0.875, 1, 1.25, 1.5, 2, and 2.5 rem.
- Font weights: 400, 500, 600, and 700.
- Line heights: 1.2, 1.5, and 1.75.

Typography is an independent scale; not every font size is a multiple of four.

### Spacing

Spacing follows a 4 CSS pixel reference grid at a root font size of 16px. A spacing token numbered N equals N multiplied by 0.25rem.

Available spacing steps: 1, 2, 3, 4, 6, 8, 10, 12, 16, and 20.

Use rem values without overriding the user's root font size. Spacing tokens describe distances; component dimensions use size tokens instead.

### Shape and Motion

- Border radii: 0.25rem, 0.5rem, 0.75rem, and 1rem.
- Borders: normally 1 CSS pixel.
- Motion durations: 100ms, 200ms, and 300ms. These values are available when motion is needed; no animation is required by this document.

### Colors

The current light-theme palette:

- Background: `#ffffff`.
- Surface: `#f9fafe`.
- Border: `#d1d5db`.
- Primary text: `#181c2d`.
- Secondary text: `#62677e`.
- Primary accent: `#7c3aed`.
- Primary hover accent: `#6d28d9`.
- Primary surface: `#ece6fc`.

Use semantic color tokens rather than repeating hexadecimal values. Future themes should override color roles without changing layout rules. Dark and system theme switching are not implemented yet.

## Responsive Strategy

Mobile styles are the default. Larger layouts enhance them using the same breakpoint in the files that need it.

```css
@media (width >= 768px) {
  /* Larger viewport enhancements */
}
```

The current breakpoint is 768 CSS pixels. No additional tablet or desktop breakpoint is needed until the content requires one. CSS custom properties cannot be used directly in media query conditions, so keep this shared literal consistent.

The following reference values assume a root font size of 16px:

- Application title: 16px on mobile, 20px on larger screens.
- Game title: 24px on mobile, 32px on larger screens.
- Game mode: 12px at every width.
- Move label: 16px at every width.
- Footer text: 14px at every width.
- Page padding: 16px on each side at every width.
- Game area gap: 32px at every width.
- Heading gap: 8px at every width.
- Move group gap: 12px on mobile, 24px on larger screens.
- Move width: available container width on mobile, 152px on larger screens.
- Move minimum height: 64px on mobile, 144px on larger screens.
- Move illustration size: 40px on mobile, 64px on larger screens.
- Move border radius: 16px at every width.
- Shared button minimum height and icon-only minimum width: 44px at every width.

Responsive typography, move spacing, and component sizing use semantic tokens in `tokens.css`. Direction and wrapping remain in the CSS files responsible for the corresponding layout.

The move group is a column on mobile and a centered, wrapping row on larger screens. Each move displays its illustration and label in a row on mobile and in a column on larger screens. Wrapping also prepares the layout for future configurations with more than three moves; game configuration itself is not implemented by this refactoring.

## Accessibility and Verification

Preserve visible keyboard focus, accessible names for icon-only controls, decorative image alternatives when a visible label is already present, and the existing minimum button target size. Avoid fixed heights for text-containing controls and do not hide horizontal overflow as a substitute for correcting layout.

Test the interface at widths of 320px, 390px, 767px, 768px, 1024px, and 1440px. Check both English and Russian translations, keyboard navigation, text resizing, and horizontal overflow. Contrast and responsive behavior require browser verification; this document does not certify conformance.

Before committing, run:

```sh
mise run fix
mise run verify
```

## Extending the System

Introduce a token only for a meaningful role, a reused decision, or a value that changes consistently across viewports or themes. Prefer existing foundation values where they fit. Do not tokenize structural CSS keywords or add speculative breakpoints. Keep the implementation and this document synchronized.
