# Dark Feature Card UI Upgrade — Runnable Project

Recreation of the uploaded **“DARK FEATURE CARD UI UPGRADE — HTML | CSS”** video.

## Video UI recreated

### Basic Feature Card
- Warm orange background and rounded corners.
- White outlined lightning icon.
- Number `01`.
- Heading: **Fast Performance**
- Description: “Build faster experiences with smooth performance and efficient interactions.”

### Premium Feature Card
- Near-black layered gradient background and fine border.
- Warm orange liquid shape across the top-right corner.
- Orange rocket icon tile with glow/shadow.
- Outlined `01` number pill.
- `PERFORMANCE` eyebrow label.
- Heading: **Faster Experience**
- Orange accent line.
- Description: “Optimized interactions designed for speed, fluidity and a seamless user experience.”
- Three orange dots at bottom-right.
- Hover/focus animation expands the liquid shape, lifts the icon, extends the accent line and intensifies the card glow.

## Functional behavior
- Premium card responds to mouse hover and keyboard focus.
- Smooth transitions reproduce the video interaction.
- Responsive one-column layout on narrow screens.
- Respects `prefers-reduced-motion`.

## Readable source code transcribed from the video

### HTML (visible premium-card structure)

```html
<section class="version premium-version">
  <div class="premium-card">
    <svg class="premium-liquid" viewBox="0 0 500 500"
      preserveAspectRatio="none"></svg>
    <div class="premium-number">01</div>
    <div class="premium-icon"></div>
    <div class="premium-content">
      <div class="premium-label">PERFORMANCE</div>
      <h3>Faster <br />Experience</h3>
      <div class="premium-line"></div>
      <p>Optimized interactions designed...</p>
    </div>
    <div class="premium-orbit">
      <i></i>
    </div>
  </div>
</section>
```

### CSS (legible on-screen portions)

```css
.premium-card {
  background: linear-gradient(145deg,
    #1b1a21 0%, #15151d 55%, #101014 100%);
  border: 1px solid #292934;
  box-shadow: 0 20px 55px rgba(0, 0, 0, .38);
  transition: all 0.5s ease;
}

.premium-liquid {
  transition: transform 1.15s cubic-bezier(0.16, 1, 0.3, 1);
  transform: scale(1.4);
}

.premium-icon {
  background: linear-gradient(145deg, #f2a65f, #d95f20);
  box-shadow: 0 15px 30px rgba(224, 138, 62, 0.28);
  transition: transform 0.65s cubic-bezier(0.16, 1, 0.3, 1);
}
```

The video code panel is small; the visible HTML structure, CSS gradients, colors, shadows, transition durations and cubic-bezier values are transcribed above. The remaining implementation is completed from the visible design and hover behavior; this is not a byte-for-byte extraction of the creator's complete original source.

## Run locally

No dependencies or build step required.

1. Extract the ZIP.
2. Open `index.html` in a modern browser.

Optional local server:

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`.

## Project structure

```text
dark-feature-card-ui-upgrade-project/
├── index.html
├── README.md
├── css/
│   └── styles.css
└── js/
    └── app.js
```
