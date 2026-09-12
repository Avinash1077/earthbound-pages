# Preserve the page and animate the Earth

## Scope
- Recreate the supplied page at `/` without changing its visible wording, typography, colors, layout, or imagery.
- Use the supplied image as the exact visual source so the page remains unchanged.
- Add a subtle, continuous Earth rotation while keeping the foreground figure and surrounding interface visually fixed.
- Keep the presentation scaled cleanly across desktop and smaller screens.

## Technical details
- Store the supplied artwork through the project asset flow.
- Layer masked sections of the Earth over the unchanged artwork and rotate only those sections.
- Respect reduced-motion preferences by disabling the rotation when requested by the visitor’s device.
- Add page-specific title and social metadata, then verify the animation and layout in the live preview.
