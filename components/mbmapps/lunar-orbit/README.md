# Lunar Orbit

A full-viewport WebGL 2 scene with a silver particle cloud, a lone astronaut and a procedural lunar basin. Controls use icons and accessible names. The scene has no visible title or body copy during normal operation.

Open [MBMApps-Lunar.html](MBMApps-Lunar.html) directly in a WebGL 2 browser or copy it into a project's static assets. It has no runtime packages, external models, media files or network requests.

## Embed

Give the scene its own document so its canvas, keyboard handlers and full-screen styles stay isolated. The following example assumes the HTML file lives beside the host page.

```html
<iframe
  title="Interactive lunar landscape"
  src="./MBMApps-Lunar.html"
  sandbox="allow-scripts"
  loading="lazy"
  style="width:100%;height:80svh;border:0;display:block"
></iframe>
```

The scene consumes wheel and touch input for camera movement. For an embedded page, leave space outside the frame for scrolling. Provide an accessible description in the host page if the visual carries meaning.

## Interaction

Drag to orbit. Scroll or swipe vertically to move the camera. Tap to scatter particles. Space toggles pause, R replays, M opens settings and H hides or restores controls and crosshairs. Home and End select close and wide views. With reduced motion enabled the scene starts paused.

## Check before reuse

Run `node verify.cjs` from this folder. This checks the file digest, offline packaging, animation logic and camera clearance with drawing mocked. For a visual check, run the file in a WebGL 2 browser, replay the opening, inspect the wide view and exercise pause, orbit, scatter and reset. Verify reduced motion, mobile framing and frame rate in the destination application.

## Provenance

MBMApps supplied this standalone implementation. All scene geometry, shading and motion are generated in code. No third-party redistribution permission or open-source license is asserted here.
