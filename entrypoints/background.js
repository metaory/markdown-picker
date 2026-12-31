import { injectPick } from "@/utils/inject";

export default defineBackground(() => {
  browser.commands.onCommand.addListener(async (command) => {
    if (command !== "pick") return;
    const msg = await injectPick();
    await browser.action.setBadgeText({ text: msg ? "!" : "" });
    await browser.action.setTitle({ title: msg || "HTML to Markdown" });
  });
});
