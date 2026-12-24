import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  // The build pack is reference material and finished tools, not app code
  globalIgnores(['.next/**', 'next-env.d.ts', 'reference/**', 'starter/**', 'tools/**', '.claude/**', '.film/**', '.look/**']),
]);
