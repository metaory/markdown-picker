# Chrome Web Store privacy information

This document describes the current extension implementation: `activeTab`, `scripting`, and `clipboardWrite`; no analytics, remote service, or extension storage is used.

## Single purpose

HTML to Markdown Selector lets a user select an element on the current webpage, convert it to Markdown, and copy the result to the system clipboard.

## Permission justifications

| Permission       | Justification                                                                                                                           |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `activeTab`      | Allows temporary access to the current tab after the user starts the picker, so the picker can be injected into that tab.               |
| `scripting`      | Injects the picker and its highlight overlay into the current tab after the user starts the picker.                                     |
| `clipboardWrite` | Writes the converted Markdown to the system clipboard after the user clicks an element. The extension does not read clipboard contents. |

## Data usage

### Data handled

- **Website content:** When the user clicks an element while the picker is active, the extension reads that element's content to convert it to Markdown. If the clicked element is part of a table, the extension converts the containing table. The conversion runs locally in the page. The resulting Markdown is copied to the system clipboard.
- **Active tab identifier:** When the user starts the picker, the extension obtains the active tab's identifier so it can inject the picker into that tab. It does not store the identifier.

The picker does not convert page content merely from being enabled or hovered. The selected content and tab identifier are used transiently in memory. The extension does not retain them in extension storage, send them to a server, or share them with the developer or third parties. It does not read clipboard contents.

### Purpose limitation

The extension handles this data only to inject the picker in the active tab, convert the element the user selects, and copy the conversion to the clipboard. It does not sell user data, use it for unrelated purposes, or use or transfer it for creditworthiness or lending purposes.

## Privacy policy draft

### HTML to Markdown Selector Privacy Policy

When you start the picker, HTML to Markdown Selector accesses the active tab to display the picker. Hovering over the page identifies an element for highlighting. When you click an element, the extension reads its content, converts it to Markdown in your browser, and copies the result to your system clipboard. For a table cell or row, the containing table is converted.

The extension uses the active tab identifier only to inject the picker. Selected page content and the tab identifier are handled temporarily in memory. The extension does not save them in extension storage, transmit them to a server, or share them with the developer or third parties. It does not read clipboard contents. The extension contains no analytics or telemetry code.

You can prevent page content from being processed by not starting the picker or by pressing Escape to cancel before selecting an element. Pages that restrict extension access cannot be selected.

## Before publishing

Host the privacy policy draft at a public URL and enter that URL in the Chrome Web Store Dashboard if required by the data handling declaration. Recheck the wording against the release build if its permissions or data handling change.

References: [Chrome Web Store User Data FAQ](https://developer.chrome.com/docs/webstore/program-policies/user-data-faq/) · [Chrome Web Store Program Policies](https://developer.chrome.com/docs/webstore/program-policies/)
