# V&S: Vibe & Stack

**You pick the stack. AI brings the vibes.**

**[Live demo → erick-6.github.io/vibe-and-stack](https://erick-6.github.io/vibe-and-stack/)** · works on desktop, tablet and phone

AI coding assistants can write code in seconds, and they will also quietly choose your database, framework and
hosting if you let them. V&S: Vibe & Stack is a visual playground for beginners and "vibe coders" to design their software
architecture *before* they prompt. You explore every layer of a real product, see what each technology does and why
some pieces can't work together, and write down your reasons. Then you hand your AI a brief it has to follow.

[![Demo: hover the 3D stack, jump into a layer, add React, see Nuxt locked with the reason, add and remove Next.js, then review the blueprint](docs/demo.gif)](https://erick-6.github.io/vibe-and-stack/)

<sub>Hover the 3D stack, jump into a layer, add React, see why Nuxt is locked, add and remove Next.js, then review the blueprint.</sub>

## Highlights

| | |
|---|---|
| **802 technologies, 52 categories, 9 layers** | From frontend frameworks to vector databases, CI/CD, payments, IoT and Web3. Each card has a real logo, a plain-English description, a difficulty level and an everyday comparison. |
| **A compatibility engine that explains itself** | Cards that can't work together refuse to merge, and the app says why: *"Pinia needs Vue.js, but you chose React as your Frontend Framework."* Reasons follow chains of dependencies. |
| **Think before you pick** | Each layer starts with the questions a senior engineer would ask. Tooltips suggest alternatives worth comparing. |
| **Decision log** | Write a one-sentence reason for each choice. The review shows how many choices you've explained. |
| **AI brief export** | One click copies a prompt that tells an AI assistant to use exactly your stack, explain its work and ask before adding anything. Or download it as a `CLAUDE.md` for your project folder, so Claude Code follows your stack every session (rename it `AGENTS.md` for other assistants). |
| **Share links** | The whole blueprint, including your reasons, is encoded in the URL. No backend or account needed. |
| **Light and dark mode** | Follows the system setting, remembers your choice and switches with a circular reveal animation. Dark logos get generated dark-mode variants. |
| **Keyboard first** | ⌘K command menu, undo and redo (⌘Z / ⇧⌘Z), arrow keys, and a shortcuts screen (`?`). |
| **Your stack, in 3D** | The home screen is a Three.js "exploded stack": nine glass layers carrying their logos. It follows your cursor, spreads apart as you scroll, rebuilds itself from your own picks, and every layer is a shortcut into that part of the journey. |
| **Small, purposeful motion** | Cards light up around the cursor in their layer's colour, giant layer numbers drift past with pure-CSS scroll-driven animation, and the headline rises in word by word. All of it switches off with `prefers-reduced-motion`. |
| **Works on any screen** | Sideways scrolling on desktop, a vertical journey on phones and upright tablets, and tap-to-open bottom sheets wherever there's no hover. |

<table>
  <tr>
    <td><img src="docs/layer-dark.png" alt="A layer page with 'Ask yourself first' questions"></td>
    <td><img src="docs/tooltip-dark.png" alt="Tooltip with compatibility status and alternatives"></td>
  </tr>
  <tr>
    <td><img src="docs/review-light.png" alt="Review screen with architecture diagram"></td>
    <td><img src="docs/decisions-light.png" alt="Decision log with reasons for each choice"></td>
  </tr>
</table>

### On a phone

<p>
  <img src="docs/mobile-intro.png" alt="Home screen on a phone" width="240">
  <img src="docs/mobile-sheet.png" alt="Bottom sheet with card details on a phone" width="240">
  <img src="docs/mobile-dark.png" alt="Category in dark mode on a phone" width="240">
</p>

## Try it in a minute

1. Open the [live demo](https://erick-6.github.io/vibe-and-stack/) and pick **Web app / SaaS** under "What are you building?".
2. Scroll to **Templates** and load **SaaS web app**.
3. Go to **Frontend Framework** and try **Vue.js**. The app explains what would break and offers a swap.
4. Hover **Pinia** (or tap it on a phone) to see a card that's locked, and why.
5. Open your **blueprint**, write a reason for a few choices, and click **Copy AI brief**.

## Run it

```sh
npm start          # http://localhost:5317
npm run check      # validate the data, icons and guide links, then run the compatibility tests
```

Requires Node 18 or newer. There are no dependencies to install.

## How it's built

No framework, no bundler and no npm packages, on purpose. The whole app is plain HTML, CSS and JavaScript, which keeps
it fast to load and easy to read. The one exception is [Three.js](https://threejs.org), which the 3D hero loads from a CDN
only once WebGL is confirmed. If it can't load, the page falls back to a flat logo grid and nothing else changes.

```
index.html            page shell, sets the theme before first paint
css/style.css         design tokens (light + dark), layout, components
js/data/*.js          the 802 cards, one array per technology
js/guide.js           project types, templates, diagram layout, per-layer questions
js/engine.js          the compatibility engine (runs in the browser and in Node)
js/app.js             UI: horizontal track, cards, dock, tooltips, review, exports
js/stack3d.js         the 3D hero (Three.js ES module, loaded on demand)
tools/                data checks, engine tests, icon download, dark-logo generator, static server
```

### The compatibility engine

Each card declares what it **needs**, what it **provides** and what it **conflicts** with:

```js
["prisma", "Prisma", "d:prisma", "…", 1, 1, "be:js;sql,mongodb"]
// needs: (a JavaScript or TypeScript backend) AND (a SQL database OR MongoDB)
```

- **Pick-one categories** (frontend framework, cloud provider…) act as slots: picking another card swaps it in.
- **Locked:** a requirement can no longer be met by anything, so the card can't be added. The engine searches through
  providers recursively, so it also catches indirect dead ends (shadcn/ui → React → a JS frontend, but you chose Elm).
- **Clashes:** adding the card would conflict with, or break, something you've already chosen. You get a swap dialog
  listing exactly what would be removed.
- **Auto-add:** when only one card can satisfy a requirement, it's added for you (Django adds Python, S3 adds AWS).

Evaluating all 802 cards against the current blueprint takes about 30 ms, so the whole board updates on every click.
`tools/test-engine.mjs` covers 25 scenarios, plus loading every template without conflicts.

### Dark-mode logos

Many brand logos are black (Vercel, GitHub, Next.js) or have a dark wordmark (AWS), so they disappear on a dark
background. Inverting every logo with a CSS filter would ruin brand colours. Instead, `tools/dark-icons.mjs` reads each
SVG and works out which colours are dark and unsaturated:

- **Single-colour logos:** dark and light are swapped.
- **Multi-colour logos:** only the dark parts are lightened, keeping their hue (Django's green stays green).
- **Dark details on top of colour** (the letters on the JavaScript square): left alone.

It writes 229 dark variants, and the app switches image sources when the theme changes.

### The 3D stack

`js/stack3d.js` is a small, self-contained ES module. The app hands it the layers and the logos to show, and it calls
back when a layer is picked:

- **Geometry:** each layer is an extruded rounded rectangle with its own top and side materials, so the edge carries
  the layer's colour. An orthographic camera looks at a corner, so the slabs read like an architecture diagram.
- **Logos:** SVGs are drawn onto canvases and used as sprite textures. Tiles sit along each slab's front edges, the
  part the slab above never hides.
- **Labels are HTML,** projected from 3D every frame, so the text is crisp, uses the site's font and can be reached
  with the keyboard.
- **It only renders when needed:** the loop pauses when the hero is off screen or the tab is hidden, and with reduced
  motion it draws only when something changes.

### Design decisions

- **Horizontal scrolling** turns the architecture into a journey: one category per screen, in the order you'd actually
  decide things. The mouse wheel drives a smoothed scroll with eased inertia.
- **One visual signal per state:** a black ring means selected, a lock means unavailable, ⇄ means it would replace
  something, ★ means popular. Colour comes from the logos, not the interface.
- **Explanations everywhere:** every refusal, swap and auto-add comes with a reason in plain English, because the point
  is to learn, not just to click.
- **Same app, any device:** phones get a vertical scroll and bottom sheets instead of a squeezed desktop layout. The
  compatibility engine and all features are shared; only the layout and the input model change.
- **Respects the user:** `prefers-color-scheme`, `prefers-reduced-motion`, visible focus rings and keyboard access
  throughout.

## Credits

Logos come from [Devicon](https://devicon.dev) and [Simple Icons](https://simpleicons.org), downloaded once into
`assets/icons/` by `npm run icons`. Concepts like REST or Webhooks, and brands missing from both sets, get a
generated emoji or initials tile. All trademarks belong to their owners.
