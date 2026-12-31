/** @returns {Promise<string>} error message, or empty on success */
export const injectPick = async () => {
  const [tab] = await browser.tabs.query({ active: true, currentWindow: true });
  if (!tab?.id) return "No active tab";
  const target = { tabId: tab.id };
  return browser.scripting
    .insertCSS({ target, files: ["/assets/overlay.css"] })
    .then(() =>
      browser.scripting.executeScript({
        target,
        files: ["/content-scripts/pick.js"],
      }),
    )
    .then(
      () => "",
      () => "This page cannot be picked",
    );
};
