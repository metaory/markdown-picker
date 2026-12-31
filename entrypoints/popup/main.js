import "./style.css";
import { injectPick } from "@/utils/inject";

const shortcut = document.querySelector("#shortcut");
const label = shortcut.querySelector("span");
const pick = document.querySelector("#pick");
const err = document.querySelector("#err");

const showErr = (text) => {
  err.hidden = !text;
  err.textContent = text;
};

const commands = await browser.commands.getAll();
const combo = commands.find((c) => c.name === "pick")?.shortcut;
if (combo) {
  shortcut.dataset.on = "";
  label.textContent = combo;
}

shortcut.addEventListener("click", async () => {
  if (browser.commands.openShortcutSettings) {
    await browser.commands.openShortcutSettings();
    return;
  }
  const url = import.meta.env.FIREFOX ? "about:addons" : "chrome://extensions/shortcuts";
  await browser.tabs.create({ url });
});

pick.addEventListener("click", async () => {
  const msg = await injectPick();
  showErr(msg);
  if (msg) return;
  window.close();
});
