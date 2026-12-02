# Figma Handoff Specification

Create a Figma file named **SupportFlow — Product UI** and use this document as the implementation brief. The shipped React UI uses a 248px desktop sidebar, a 94px top bar, a cool neutral canvas (#F4F6FB), white panels, and primary blue (#3157D5). Typography: Manrope for headings and DM Sans for body copy.

## Frames to design
1. Sign in / Create account — 1440×900 and 390×844.
2. Workspace overview — 1440×1000 and 768×1024.
3. Ticket list — 1440×900, including search and status filter.
4. New ticket form — 1440×900 and 390×844.
5. Ticket detail — conversation column plus ticket metadata panel.

## Component library
Buttons (primary/disabled), text inputs, text area, select, status pills, priority pills, metric cards, ticket rows, comment item, sidebar navigation, avatar, alert and empty state. Use 8px spacing increments, 8–12px corner radii, and visible focus states.

## Handoff checklist
- Name frames and components clearly.
- Use Auto Layout for cards, forms, navigation, and ticket rows.
- Define colour and typography styles as variables.
- Include hover, focus, disabled, loading, error, and empty states.
- Add responsive variants for mobile.
- Compare the implementation against the Figma frames at matching viewport sizes before claiming pixel-accurate implementation.

The repository contains the coded UI and this design brief; it does not contain a live Figma file. Create the Figma file in your own Figma account and add its share URL to the README when ready.
