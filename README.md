# Week 7 Day 1 - Animation Lab

Declan Wilde | WEB403 | December 8, 2026

Three assigned CodeSandbox projects downloaded and combined into one React app with navigation. All animations execute locally; no iframe or CodeSandbox sign-in is required.

## Run

Use Node 24 or newer. Run `npm ci`, then `npm start`. Open the local address displayed. `npm run build` produces `dist/`; `npm test` checks navigation and chart data behaviour.

## Original starters and credits

- [Animated Bar Chart using react-move](https://codesandbox.io/s/w0ol90x9z5), workspace animateddata.
- [React Vertex - Sphere of Spheres](https://codesandbox.io/s/jn073), workspace sghall.
- [Collapsible Tree w/ VX](https://codesandbox.io/s/ww0xkyqonk), workspace sghall.

Untouched exported sources, including their package manifests and sphere texture, are in `originals/`. The integrated source is in `src/demos/`. These are third-party teaching examples; the integration and presentation shell are my coursework changes.

## Integration changes

- One package manifest and React 16.14 across all demos; the original exports use React 16.3.2, 16.8.6 and 17.0.2. Router and react-router-dom are 4.3.1 as requested.
- Vite replaces obsolete Create React App tooling so the combined app builds on current Node.
- Shared navigation uses HashRouter so a static server can refresh any demo.
- Removed individual ReactDOM mounting calls and exported components instead.
- Bar chart uses react-move 6.5's named NodeGroup export, matching the tree. Retained add/remove/update and enter/update/leave transitions. Replaced its fixed 2200px SVG height with a data-sized viewBox. Scoped its stylesheet to avoid restyling the whole app.
- Sphere retains React Vertex, the original 50-sphere textured geometry, moving light, D3 timer and orbit camera. Its canvas measures its panel rather than covering the entire browser window. Added a friendly WebGL error boundary.
- Tree retains VX hierarchy, animated links/nodes, orientation and link-type selectors. Its mutable demo data is cloned once per mount so branch state does not leak into later route visits.
- Tree branches also expose labelled keyboard controls (Enter/Space).
- Original timers are cleaned up on unmount.

## Present it

1. Open Bar chart. Click Add item, Remove item, then Update values. Explain stable keys and transitions for entering, updating and leaving bars.
2. Open Spheres. Drag to orbit. Explain `Scene` runs a D3 timer, rotates the group and moves a point light; `Spheres` calculates 50 positions and applies the supplied texture.
3. Open Tree. Click the root circle, then branch rectangles. Change orientation and link style. Explain hierarchy layout and animation of nodes and connecting paths.
4. Show App.jsx: Router changes the displayed component without reloading a separate project.

GitHub: https://github.com/Declan-101/m6-w3-d1-demo
GAP destination: Week 7 Day 1 Exercise Submission. Nothing submitted automatically.
