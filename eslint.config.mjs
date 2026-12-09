import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import prettierRecommended from 'eslint-plugin-prettier/recommended';

export default defineConfig([
    ...nextVitals,
    ...nextTs,
    prettierRecommended,
    {
        rules: {
            'no-console': 'warn',
            'no-debugger': 'warn',
            'no-var': 'warn',
            'no-alert': 'warn',
            'eol-last': 'error',
            'prettier/prettier': ['error', { endOfLine: 'auto' }],
        },
    },
    globalIgnores(['.next/**', 'out/**', 'build/**', 'next-env.d.ts']),
]);
