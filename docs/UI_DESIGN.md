# SupportFlow UI Design Direction

## Selected direction
Professional light-mode SaaS interface based on the approved SupportFlow dashboard reference.

## Visual system
- **Primary:** blue `#1764E8` for primary actions, active navigation, and key links.
- **Background:** soft cool grey `#F6F8FC` with white content surfaces.
- **Text:** deep navy `#17243B` for headings and body text.
- **Secondary text:** muted slate for supporting labels and metadata.
- **Status colors:** blue for in-progress, amber for open/waiting, green for resolved, violet for secondary status accents.
- **Logo:** chat-bubble mark with three message dots, paired with the SupportFlow wordmark.

## UX principles
- Clear hierarchy and consistent spacing.
- Readable typography and restrained use of color.
- Responsive layouts for smaller screens.
- Visible keyboard focus states and semantic navigation.
- Dashboard visualizations use values returned by the existing API; no fabricated time-series data is shown.

## Scope of this UI update
Only the React presentation layer is changed. Existing authentication, API requests, ticket operations, database schema, and server behavior remain unchanged.

## Approved visual reference
See `design-reference.png` for the selected light-mode dashboard direction.
