# Home Signature Hero Design Spec

Sid wants the plain round portrait on the home page replaced with something creative that does not look templated or overdone. The starting inspiration was Bryl Lim's portrait, which blends into the page instead of sitting in a frame.

## Goals

- One idea: the line Sid leans on is the pen stroke that writes his name.
- The photo blends into the page in both themes, with no visible cutout edge.

## Non-goals

- Colour, dots, cursor effects or anything that keeps moving.
- Changing the intro copy, buttons or links.

## Approaches considered

| Approach | Trade-off | Decision |
|---|---|---|
| **Soft-fade photo with a one-line signature, intro beside it** | On phones it is taller than the circle, so the intro starts lower on the page | **Chosen by Sid** |
| Photo on one side, name on the other | Fills the space on the right, but Sid preferred the photo and name together after seeing it built both ways round | Rejected |
| Dotted portrait, or head following the cursor | Closest to Bryl's, but Sid did not like the look | Rejected |
| Giant "Sid" with Sid as the "i" | Strong idea, but too big | Rejected |
| Proof sheet, gold paint, dry brush, shirt drawn as a line | Explored as mockups | Rejected |

## Design

- **Layout:** the photo sits centred above the name, and the line starts at his sleeve, runs under the photo and curls down into the "S". From 768px up, this is the left half of the hero, with the intro, buttons and links on the right. Below that, the intro follows underneath.
- **Photo:** the iced coffee photo (`public/photos/photo11.jpg`) in black and white, solid past the cup and fading out just above the line. Dark mode keeps a little of the café wall behind the hair so the hair is never cut. Light mode uses a softened edge and slightly darker tones.
- **Name:** "Hey, I'm" is set in the site font, and "Sid" is the pen line in the same ink colour.
- **Motion:** plays once and is done about 1.5 seconds after the page loads. With reduced motion, the finished version shows straight away.
- **Accessibility:** the heading reads "Hey, I'm Sid."; the drawing is hidden from screen readers.
- **Size:** `--photo-scale` in `app/global.css` is the only number that sets the photo's size. The photo grows from the line.
