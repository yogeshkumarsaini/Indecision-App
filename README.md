# Indecision App

A small React-based app that helps a user decide by picking a random option from a list. This repository contains a simple pre-built ES5 bundle (scripts/app.js) and a minimal `index.html` that loads React via CDN.

Project overview
This is a small "Indecision" app. Users can:
- Add options
- Remove all options
- Ask the app to pick one option at random (an alert shows the choice)

Files
- index.html — minimal HTML page that mounts the app to `#app` and loads React from CDN.
- scripts/app.js — compiled ES5 bundle containing the React components and app logic.
- (Optional) src/ — source files (if you have the original JSX/source, not included here)

How to run (quick)
Run any static HTTP server from the project root so the path `/scripts/app.js` resolves correctly; then open the URL the server provides in your browser. Any simple static server (for example `serve` or `live-server`) will work.

How it works — components
- IndecisionApp (root)
  - Manages state: options (array)
  - Methods:
    - handleDeleteOptions() — clears all options
    - handlePick() — picks a random option and alerts it
    - handleAddOption(option) — validates and adds a new option, returns an error string if invalid
  - Renders Header, Action, Options, AddOption

- Header (stateless)
  - Props: title (default: "Indecision"), subtitle (optional)

- Action (stateless)
  - Props: hasOpttions (boolean) — controls disabled state of the "What Should I do?" button
  - NOTE: prop name has a typo "hasOpttions" (double 't') but is used consistently in the code

- Options (stateless)
  - Props: options (array), handleDeleteOptions (function)
  - Renders a "Remove All" button and maps options to Option components

- Option (stateless)
  - Props: optionText — displays a single option

- AddOption (stateful)
  - Manages local error state when adding options
  - Calls parent handleAddOption and shows returned error message

Known issues & suggestions
- The `Options` component renders an extra Option without props at the end — remove that extra element to avoid an empty entry.
- There is a prop name typo: `hasOpttions` (two t's). Consider renaming to `hasOptions` and update all usages.
- No way to remove individual options — add a "remove" button per option and a handler to delete a single item.
- No persistence — options do not persist across reloads. Add localStorage save/load in component lifecycle methods.
- The code is compiled ES5 UMD. Consider keeping a `src/` directory with JSX and using a build tool (Babel + bundler or Vite) for development and modern React.
- React version is v16 (CDN). Consider upgrading and using modern React (hooks + functional components) for a cleaner codebase.

Possible next improvements
- Add per-option delete
- Persist options to localStorage
- Convert to modern React + JSX and set up a dev build
- Add CSS styling and accessibility improvements
- Add tests (Jest + React Testing Library)

Contributing
- Open an issue or submit a PR with changes.
- If you'd like, I can update the code to fix specific issues (e.g., remove the empty Option render, rename `hasOpttions`, or convert to modern React). Tell me which change you want and I'll update the files.

License
MIT

Contact / Maintainer
- GitHub: @yogeshkumarsaini
