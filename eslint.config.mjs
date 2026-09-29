// @ts-check
import withNuxt from "./.nuxt/eslint.config.mjs";

export default withNuxt({
  ignores: ['dist', '.output', '.nuxt', '.idea'],
  files: ['**/*.vue', '**/*.ts'],
  rules: {
    'no-console': 'warn',
    'vue/no-multiple-template-root': 'off',
    'vue/html-self-closing': 'off',
  },
});
