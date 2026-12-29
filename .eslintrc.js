module.exports = {
  env: {
    browser: true
  },
  ignorePatterns: [
    'components/Blob/blobCreator.js',
    'Shaders/Shaders.js',
    'providers/scroll/utilities.js',
    '**/*.jsx'
  ],
  extends: [
    'airbnb-typescript',
    /* NOTE: 'airbnb/hooks' is intentionally omitted. It registers the
       react-hooks plugin, which eslint-config-next (>=15) also registers,
       and ESLint 7/8 errors on the duplicate. next/core-web-vitals already
       enables rules-of-hooks and exhaustive-deps. */
    'plugin:@typescript-eslint/recommended',
    'plugin:@typescript-eslint/recommended-requiring-type-checking',
    'plugin:import/errors',
    'plugin:import/warnings',
    'plugin:import/typescript',
    'prettier',
    'next/core-web-vitals',
    'next'
  ],
  parserOptions: {
    project: './tsconfig.json'
  },
  plugins: ['react', '@typescript-eslint', 'prettier', 'import'],
  rules: {
    /* NOTE: https://github.com/facebook/create-react-app/pull/8177 */
    '@typescript-eslint/ban-types': [
      'error',
      {
        types: {
          'React.FC': null
        }
      }
    ],
    'import/order': [
      'error',
      {
        groups: [
          'builtin',
          'external',
          'internal',
          'parent',
          'sibling',
          'index'
        ],
        'newlines-between': 'always',
        pathGroups: [
          {
            pattern: '~/**',
            group: 'internal'
          }
        ]
      }
    ],
    'no-param-reassign': ['error', { props: false }],
    'prettier/prettier': 'error',
    'react/jsx-props-no-spreading': 'off',
    /* NOTE: https://github.com/yannickcr/eslint-plugin-react/issues/2396 */
    'react/require-default-props': 'off',
    'react/display-name': ['off'],
    '@typescript-eslint/no-floating-promises': ['off'],
    'jsx-a11y/anchor-is-valid': ['off']
  },
  settings: {
    /* Required by @next/next/no-html-link-for-pages. eslint-config-next
       normally injects this, but the local `settings` block here takes
       precedence. */
    next: {
      rootDir: __dirname
    },
    'import/resolver': {
      typescript: {
        alwaysTryTypes: true,
        paths: './tsconfig.json'
      }
    },
    react: {
      pragma: 'React',
      version: 'detect'
    }
  },
  overrides: [
    {
      env: {
        jest: true,
        node: true
      },
      files: [
        '**/__tests__/**/*.{ts,tsx}',
        '**/*.{test,spec}.{ts,tsx}',
        'jest.setup.ts'
      ],
      extends: [
        'plugin:jest/recommended',
        'plugin:jest/style',
        'plugin:testing-library/react'
      ],
      rules: {
        'import/no-extraneous-dependencies': 'off',
        '@typescript-eslint/no-unsafe-assignment': 'off',
        '@typescript-eslint/no-unsafe-member-access': 'off',
        '@typescript-eslint/no-unsafe-call': 'off',
        '@typescript-eslint/no-unsafe-return': 'off',
        '@typescript-eslint/no-explicit-any': 'off'
      }
    },
    {
      /* Playwright specs run in their own context, not jest's. */
      files: ['e2e/**/*.{ts,tsx}'],
      env: { node: true },
      rules: {
        'import/no-extraneous-dependencies': 'off'
      }
    }
  ]
}
