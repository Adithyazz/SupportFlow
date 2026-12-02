# Accessibility and Performance Checklist

## Implemented foundations
- Semantic `main`, `nav`, `header`, `section`, `form`, labels, buttons, and table markup.
- Explicit form labels and accessible names for icon-only controls.
- `role=alert` for form/API errors and `role=status` for status updates.
- Visible keyboard focus styling.
- Responsive layout for narrow screens.
- `prefers-reduced-motion` support.
- Native controls and keyboard-operable navigation.

## Before release
- Run axe or Lighthouse accessibility audit on every primary route.
- Verify contrast ratios against WCAG 2.2 AA.
- Test all flows using keyboard only and at 200% zoom.
- Test with at least one screen reader.
- Add route-level lazy loading and inspect bundle size if the app grows.
- Compress and size images; avoid adding large decorative assets.
- Record Lighthouse Performance, Accessibility, Best Practices, and SEO scores with date and test environment.

Do not claim WCAG conformance solely because these foundations exist. A manual and automated audit is still required.
