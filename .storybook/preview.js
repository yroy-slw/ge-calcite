import "../src/setup.js";

/** @type { import('@storybook/web-components').Preview } */
export default {
  parameters: {
    layout: "padded",
    options: {
      storySort: { order: ["Fondations", "Patterns", "Vues"] },
    },
    a11y: {
      // Les erreurs d'accessibilité font échouer le contrôle (npm run check).
      test: "error",
    },
  },
  tags: ["autodocs"],
};
