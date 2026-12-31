# HTML to Markdown Selector

Pick a page element the way DevTools inspect does, then copy that element as Markdown.

## Dev

```sh
pnpm i
pnpm dev
```

WXT opens a Chromium-family browser with the extension and hot-reloads on save. Use `pnpm dev:firefox` for Firefox.

Click the toolbar icon, then **Pick element** to start immediately. Use **Set shortcut** to open the browser shortcut page. After the combo is set, pressing it starts the same picker. Suggested default is `Alt+Shift+S`.

Hover for the dashed box, click to copy Markdown, or press Escape to cancel.

Restricted pages (`chrome://`, the Web Store) cannot be picked.

## Build

```sh
pnpm build
pnpm build:firefox
```

## Release

Push a tag that matches `package.json` `version` (`0.1.0` is tagged `v0.1.0`). GitHub Actions zips the Chrome MV3 build, attaches it to a GitHub Release, and submits it to the Chrome Web Store with the v2 API.

```sh
git tag v0.1.0
git push origin v0.1.0
```

First-time listing is manual in the [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole). The store API cannot create items, so upload `pnpm zip` output once by hand, then set these repo secrets:

- `CHROME_EXTENSION_ID`
- `CHROME_PUBLISHER_ID`
- `CHROME_SERVICE_ACCOUNT_CLIENT_EMAIL`
- `CHROME_SERVICE_ACCOUNT_PRIVATE_KEY`

Create a Google Cloud service account, enable the Chrome Web Store API, add the service account email in the Dashboard Account section, and store the JSON key fields above. Run `pnpm wxt submit init` locally and choose **v2**. After secrets exist:

```sh
pnpm zip
pnpm wxt submit --dry-run --chrome-zip .output/*-chrome.zip
```

`--dry-run` checks auth and does not upload.
