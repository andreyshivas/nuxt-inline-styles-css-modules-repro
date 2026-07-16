# Nuxt `inlineStyles` + CSS Modules string `generateScopedName`

```bash
npm install
npm run check
```

```
class in server-rendered markup: _y-mt7Qbg
class in inlined <style>:        _WcviSZUO

BUG: inlined CSS does not match the rendered markup — the page is unstyled until external CSS loads
```

`features.inlineStyles` imports styles as `?inline&used` (ssr-styles plugin). With a string
pattern in `vite.css.modules.generateScopedName`, the `[hash]` includes the import query,
so the CSS inlined into the SSR response uses different class names than the rendered markup.

Upstream Vite issue: https://github.com/vitejs/vite/issues/22957
