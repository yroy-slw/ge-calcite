/** @type { import('@storybook/web-components-vite').StorybookConfig } */
export default {
  stories: ["../src/**/*.mdx", "../src/**/*.stories.js"],
  addons: ["@storybook/addon-a11y", "@storybook/addon-docs"],
  framework: { name: "@storybook/web-components-vite", options: {} },
  // Icônes et traductions de Calcite servies localement (voir src/setup.js).
  staticDirs: [{ from: "../node_modules/@esri/calcite-components/dist/cdn/assets", to: "/calcite/assets" }],
  // Calcite utilise light-dark() dans ses variables CSS. Sans cette cible, la minification de Vite
  // réécrit light-dark() pour de vieux navigateurs et casse les couleurs « transparentes » (contours fantômes).
  // Cible = navigateurs supportés par Calcite (2 dernières versions).
  viteFinal: async (config) => {
    config.build = { ...config.build, cssTarget: ["chrome123", "edge123", "firefox120", "safari17.5"] };
    return config;
  },
};
