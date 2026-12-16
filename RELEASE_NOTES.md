## ZingTouch 2.0.1

This is the first release since 1.0.6. The 2.0.0 version number was never published, so these notes cover everything since 1.0.6. **This is a major release with breaking changes. Please read "Breaking changes" before upgrading.**

### Breaking changes

- **`Pinch` and `Expand` are replaced by a single `Distance` gesture.**
  - `ZingTouch.Pinch` and `ZingTouch.Expand` are removed.
  - The registered gesture names `'pinch'` and `'expand'` are now `'distance'`.
  - `Distance` emits `{ distance, center, change }`. A negative `change` means the inputs moved closer together, which is what Pinch used to report. A positive `change` means they moved apart, as Expand did.
  - Migrate with `region.bind(el, 'distance', handler)`.
- **Angles are now in radians, not degrees.**
  - `Pan`, `Rotate` and `Swipe` report angles in radians. The output used to be degrees.
  - Rotate's angle values are now the raw `atan2` result. They no longer wrap to 0–360.
  - Pan's output also includes `currentDegree` and `degreeFromOrigin` if you want degrees.
- **Pan output has changed.**
  - It now includes `currentDistance` and a `change: { x, y }` object.
  - `distanceFromOrigin` and `currentDistance` are unrounded. They used to be rounded to 2 decimal places.
- **Gesture options are no longer silently dropped.** `Gesture.update()` now copies every option you pass. It previously copied only keys that were already truthy on the instance.

### New features

- **Lifecycle callbacks:** `Pan`, `Distance`, `Rotate`, `Swipe` and `Tap` accept `onStart`, `onMove` and `onEnd` options.
- **Server-side rendering support:** `window.ZingTouch` is only assigned when `window` exists.
- **ES module default export:** `import ZingTouch from 'zingtouch'` now works.

### Fixes and internal changes

- Fixed jittery Rotate output.
- Added a validity check so multi-input gestures are only valid when all inputs start inside the target element.
- Fixed dead code in the Swipe recognizer.
- Refactored internals to modern JS (`Array#find`, `Math.hypot`, and `const`/`let`).

### Tooling and docs

- CI moved from Travis to GitHub Actions.
- Docs moved from esdoc to jsdoc.
- Dev dependencies updated to remove known vulnerabilities.
- README assets and badges refreshed.
