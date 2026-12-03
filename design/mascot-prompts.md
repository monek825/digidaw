# digidaw mascot prompts

Use these with your image model. Attach your style reference sheet as image 1.
Image 1 is a **style reference only**: it sets the rendering (flat vector look, rounded shapes, line weight, shading, saturation).
Every prompt below tells the model to draw a **new, original character** and not to copy any character from the reference.
This keeps the mascots yours, which matters if you later make 3D models, merch or stickers.

## How the files plug into the app
1. Export each expression as a square PNG (1024×1024) with a transparent background, character centred, feet near the bottom edge, same scale across all files.
2. Name them `<name>-<expression>.png` and put them in `assets/mascots/`:
   `dawi-happy.png`, `dawi-think.png`, `dawi-cheer.png`, `dawi-oops.png`, `dawi-wink.png`, then the same five for `koko`, `dompi` and `gembok` (20 files).
3. In `characters.js` change `const USE_IMAGES = false;` to `true`. All screens switch from the SVG drafts to your images.

Expressions the app uses:
| file suffix | when it shows |
|---|---|
| `happy` | idle on the path, profile, cards |
| `think` | while a lesson question is open, tips |
| `cheer` | correct answer, lesson complete, badge earned |
| `oops` | wrong answer, budget over the limit, scam red flags |
| `wink` | Nabung empty state, profile avatar |

---

## Shared style block (paste at the start of every prompt)

```
Use image 1 only as a style reference for rendering: flat 2D vector cartoon, chunky rounded shapes, no outlines or very soft outlines, two-tone cel shading (one base colour plus one darker shade and one small highlight per material), bright saturated colours, big expressive eyes with a white highlight dot, simple readable silhouette that still works at 48 px. Do NOT copy, redraw or reference any character, creature, logo or text from image 1. The character below is a brand-new original design. Plain transparent background, character centred, full body visible, square 1:1 frame, no text, no watermark, no shadow on the ground except a very soft flat ellipse.
```

---

## 1. Dawi: piggy bank (main guide)
Personality: warm, encouraging older-sibling energy. Always believes you can do it. Never scolds.

**Character sheet (do this first, it locks the design):**
```
[shared style block]
Character sheet of one original mascot named Dawi: a chubby round piggy bank creature. Body is almost a perfect sphere, warm orange-coral (#FF7A45) with a darker orange shade (#E65A24) on the lower belly. A short dark coin slot on top of the head. Two small rounded triangle ears. A large oval snout in light peach (#FFB38C) with two oval nostrils, placed low on the face. Big round eyes set wide apart, soft pink cheek blush. Four stubby round legs, tiny curly tail, two short rounded arms. Proportions: body is 85% of the height, legs 15%. Show: front view, 3/4 view, side view, back view, all at the same scale on one sheet, plus a row of five head close-ups showing happy, thinking, cheering, worried and winking.
```

**Expression renders (one image each, attach the finished sheet as image 2 for consistency):**
```
[shared style block] Image 2 is the approved character sheet for Dawi; match it exactly (shape, colours, proportions).
Dawi, full body, front 3/4 view, expression: <EXPRESSION>.
```
- happy: `smiling with mouth open showing a small pink tongue, eyes looking at the viewer, arms relaxed at the sides`
- think: `eyes looking up and to the side, one eyebrow raised, small sideways mouth, one hand on chin`
- cheer: `eyes squeezed shut in happy arcs, huge open smile, both arms raised high, small sparkles around`
- oops: `worried eyebrows, small wavy mouth, one small sweat drop, shoulders slightly raised, still cute not sad`
- wink: `winking with the right eye, gentle closed-mouth smile, one arm waving`

---

## 2. Koko: gold coin (hyper energy)
Personality: loud, excitable, celebrates everything, a bit dramatic. Comic relief.

**Character sheet:**
```
[shared style block]
Character sheet of one original mascot named Koko: a living gold coin. A thick round disc standing upright, face on the flat side. Bright yellow face (#FFC800) inside a raised darker gold rim (#F0A000), one curved white shine stroke on the upper left of the face. Big round eyes, expressive eyebrows, wide mouth. Thin rubber-hose arms and legs in dark gold, round mitten hands, small orange-red sneakers. Proportions: the coin is 75% of the height. Show front view, 3/4 view, side view (shows the coin is thick, with a ridged edge), back view (plain gold with a small engraved star), all same scale, plus five head close-ups: happy, thinking, cheering, worried, winking.
```

**Expression renders:**
```
[shared style block] Image 2 is the approved character sheet for Koko; match it exactly.
Koko, full body, front 3/4 view, expression: <EXPRESSION>.
```
- happy: `big grin, one eyebrow cocked up confidently, arms out wide, bouncing on one foot`
- think: `pupils up and to the side, lips pushed to one side, one mitten scratching the top of the rim`
- cheer: `jumping off the ground, eyes shut in happy arcs, mouth wide open, both arms up, sparkles`
- oops: `eyes wide, eyebrows pinched up, wavy mouth, both hands on cheeks, one sweat drop`
- wink: `winking, finger-guns with both hands, cheeky smile`

---

## 3. Dompi: wallet with glasses (careful, wise)
Personality: calm, a little nerdy, notices details, gives practical tips. Says "pelan-pelan aja".

**Character sheet:**
```
[shared style block]
Character sheet of one original mascot named Dompi: a soft fold-over wallet creature, rounded rectangle body in teal (#00C2A8) with a darker teal flap (#00AE97) across the top and a small round yellow snap button in the middle of the flap. A yellow card peeks out of the top at an angle. The face is on the lower front: big round eyes behind large round black glasses, small calm smile. Short stubby legs and short rounded arms in darker teal (#009B86). Proportions: body is wider than tall (4:3). Show front, 3/4, side (shows it is thin like a wallet), back views at the same scale, plus five head close-ups: happy, thinking, cheering, worried, winking.
```

**Expression renders:**
```
[shared style block] Image 2 is the approved character sheet for Dompi; match it exactly.
Dompi, full body, front 3/4 view, expression: <EXPRESSION>.
```
- happy: `soft smile, eyes friendly behind the glasses, hands folded in front`
- think: `pushing the glasses up with one hand, eyes looking up, small thoughtful mouth`
- cheer: `eyes shut in happy arcs behind the glasses, open smile, arms raised, the card popping up out of the top`
- oops: `glasses slightly crooked, worried eyebrows, wavy mouth, one sweat drop`
- wink: `winking behind the glasses, thumbs up`

---

## 4. Gembok: padlock guard (digital safety)
Personality: serious, protective security guard, deadpan, secretly soft-hearted. Shows up for PIN, OTP and scam topics.

**Character sheet:**
```
[shared style block]
Character sheet of one original mascot named Gembok: a chunky padlock creature. Rounded-square body in purple (#8C5CFF) with a darker purple shade (#6A3DE0), a thick light lavender shackle (#C9B5FF) arching over the top like a helmet handle. A small gold star badge on the chest, lower right. Big round eyes with firm, slightly angled eyebrows, small straight mouth. Short sturdy legs and short rounded arms in darker purple. Proportions: body 70% of height, shackle 30%. Show front, 3/4, side, back views at the same scale (back shows a simple keyhole), plus five head close-ups: happy (proud, firm), thinking, cheering, worried, winking.
```

**Expression renders:**
```
[shared style block] Image 2 is the approved character sheet for Gembok; match it exactly.
Gembok, full body, front 3/4 view, expression: <EXPRESSION>.
```
- happy: `confident small smile, firm eyebrows, arms crossed, standing guard`
- think: `one eyebrow raised suspiciously, eyes narrowed to the side, hand on chin, inspecting`
- cheer: `rare big smile, eyes shut in happy arcs, one fist raised, sparkles`
- oops: `alarmed: eyes wide, eyebrows up, mouth a small wavy line, one hand raised like a stop sign`
- wink: `winking, giving a salute`

---

## Optional: 3D model reference
For turning a mascot into a 3D model (Blender, Meshy, Tripo, etc.), generate a clean orthographic turnaround after the character sheet is approved:
```
[shared style block] Image 2 is the approved character sheet for <NAME>; match it exactly.
Orthographic turnaround for 3D modelling: front, left side, back, right side, top views in one row, same scale, same height baseline, neutral pose with arms slightly away from the body (A-pose), neutral happy expression, flat even lighting, no perspective, no shading gradients, light grey background with a thin horizontal baseline.
```
Then a material/colour callout:
```
[shared style block] Image 2 is the approved character sheet for <NAME>.
Colour and material callout sheet: the character in front view with labelled colour swatches (hex values) for every material, a smooth matte vinyl-toy material look, soft rounded edges everywhere, no text other than the hex labels.
```
