# Reference designs

These are the approved screens exported from the Driftwatch design canvas (light mode; dark mode is the same markup with the `.dark` class).
They're written in the canvas's own format: `{{themeClass}}` placeholders, `<dc-import name="Topbar">` for shared parts, `<sc-for>` loops.
They won't render on their own in a browser. Read them as a spec for layout, content and copy, and rebuild them with React + Tailwind + shadcn.
Class names (card, btn, lbl l-red, chip, seg, grid…) are defined in driftwatch-theme-v2.css and map to the components in DESIGN.md.
