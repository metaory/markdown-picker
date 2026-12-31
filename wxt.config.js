import { defineConfig } from "wxt";

export default defineConfig({
  manifestVersion: 3,
  manifest: {
    name: "HTML to Markdown Selector",
    description: "Pick any webpage element and copy it as clean Markdown.",
    permissions: ["activeTab", "scripting", "clipboardWrite"],
    commands: {
      pick: {
        suggested_key: { default: "Alt+Shift+S" },
        description: "Pick element as Markdown",
      },
    },
  },
});
