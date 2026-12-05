import { addons } from "storybook/manager-api";
import { create } from "storybook/theming";

addons.setConfig({
  theme: create({
    base: "light",
    brandTitle: "GE · Calcite",
    colorPrimary: "#01629d",
    colorSecondary: "#01629d",
    fontBase: "Roboto, Arial, sans-serif",
  }),
});
