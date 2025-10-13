# Showcase `@playwright/experimental-ct-react` failure to run tests using React 18

This repository demonstrates the issue with running tests using React 18 and the `@playwright/experimental-ct-react` package.

## Issue repro

1. Clone the repository
2. Install dependencies using `pnpm install`
3. Set `NODE_ENV=development` environment variable
4. Run the tests using `pnpm test-ct`

The test failed on `await mount(...)` call with the following error:

```txt
Error: page._wrapApiCall: TypeError: Cannot read properties of undefined (reading 'useLayoutEffect')
    at http://localhost:3100/assets/MyComponent-CU2cayWb.js:1167:69
    at http://localhost:3100/assets/MyComponent-CU2cayWb.js:923:29
    at http://localhost:3100/assets/MyComponent-CU2cayWb.js:924:2
    at http://localhost:3100/assets/MyComponent-CU2cayWb.js:1167:69
    at http://localhost:3100/assets/MyComponent-CU2cayWb.js:923:29
    at http://localhost:3100/assets/MyComponent-CU2cayWb.js:924:2
    at mount (D:\temp\playwright-ct-tests-failure\node_modules\.pnpm\@playwright+experimental-ct-core@1.56.0_@types+node@24.5.0\node_modules\@playwright\experimental-ct-core\lib\mount.js:45:35)
    at D:\temp\playwright-ct-tests-failure\src\MyComponent.test.tsx:5:27
```

## Investigation notes

- The issue doesn't reproduce with `NODE_ENV=production`.