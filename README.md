# vue-router 5 file-based routing repro

Minimal Vite + Vue app using vue-router 5 file-based routing (`vue-router/vite`) with a `src/pages` directory.

## Setup

```bash
npm install
npm run dev
```

Open the app at the URL printed by Vite (typically `http://localhost:5173`).

## Route structure

```
src/pages/
  (home).vue
  workspace/
    index.vue              → /workspace  (redirects to tab-1 or tab-2)
    untabbed.vue           → /workspace/untabbed
    (tabs)/
      _parent.vue          → layout for tab routes
      tab-1.vue            → /workspace/tab-1
      tab-2.vue            → /workspace/tab-2
```

`workspace/index.vue` is a redirect page: on mount it randomly sends the user to `/workspace/tab-1` or `/workspace/tab-2`.

## Steps to reproduce

### Expected behavior

Navigating to `/workspace` should always render `workspace/index.vue` first, so its redirect logic runs before landing on a tab.

### Actual behavior

How you navigate to `/workspace` changes which component renders.

#### Case 1 — works (via RouterLink)

1. Start the dev server and open the app.
2. Click **Workspace** in the nav (`<RouterLink :to="{ name: '/workspace/' }">`).
3. Observe that `workspace/index.vue` runs: you are redirected to either `/workspace/tab-1` or `/workspace/tab-2`.

#### Case 2 — broken (direct URL)

1. Start the dev server and open the app.
2. Enter `/workspace` directly in the browser URL bar and press Enter (or refresh while already on `/workspace`).
3. Observe that `workspace/index.vue` does **not** run. Instead, `_parent.vue` renders directly (tab nav appears, but no redirect occurs).

### How to tell which component rendered

- **`index.vue` ran:** URL changes immediately to `/workspace/tab-1` or `/workspace/tab-2`.
- **`_parent.vue` ran:** URL stays at `/workspace` and you see the tab links with no content on the page and  redirect happening.

There is also a router guard that logs the route file in the console.

Both routes share the path `/workspace` in the generated route map (`/workspace/` → `/workspace`), but only the RouterLink navigation path hits `index.vue`.
