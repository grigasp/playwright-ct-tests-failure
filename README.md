# Showcase `@playwright/experimental-ct-react` failure to run tests using React 18

This repository demonstrates the issue with running tests using React 18 and the `@playwright/experimental-ct-react` package.

## Issue repro

1. Clone the repository
2. Install dependencies using `pnpm install`
3. Run the tests using `pnpm test-ct`

The test times-out on `await mount(...)` call. When run in UI mode, the following error can be found in console:

```txt
exports is not defined
ReferenceError: exports is not defined
    at http://localhost:3100/assets/index-CPo5EN7e.js:1994:5
    at http://localhost:3100/assets/index-CPo5EN7e.js:2033:5
```

## Investigation notes

1. The issue seems to happen because `react.development.js`, the main React source file, is not being properly transformed from CommonJS to ESM.
2. I narrowed the problem down to `@rollup/plugin-commonjs` thinking it's an ES module. Decision made on this line: https://github.com/rollup/plugins/blob/ca4780995433fb55b709c91f28d5c13066ebf026/packages/commonjs/src/analyze-top-level-statements.js#L41.
3. The `react.development.js` doesn't have an `import` statement - it's being added by `@playwright/experimental-ct-core` here: https://github.com/microsoft/playwright/blob/f07c8c0ac4d07865c4d7ea3696dc7d8e8ce6572f/packages/playwright-ct-core/src/viteUtils.ts#L173.
4. I confirmed removing that code resolves the problem and the test passes.
   - Rename `"//pnpm"` to `"pnpm"` in `package.json`.
   - Ensure `playwright/.cache` is removed.
   - Run `pnpm install` again.
   - Run `pnpm test-ct` and see the test pass.