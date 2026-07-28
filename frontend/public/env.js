// Runtime config, read by src/app/core/env.ts. Swap this file post-build
// (e.g. on the S3 bucket) to point a built bundle at a different API
// without rebuilding the Angular app.
window.__env = {
  apiBaseUrl: 'http://localhost:8000/api',
};
