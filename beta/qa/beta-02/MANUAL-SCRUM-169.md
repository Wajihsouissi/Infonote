# SCRUM-169 — manual check: native folder picker and permissions

Automation covers everything except the real OS dialogs (the folder picker and the browser's
permission prompt), which no test runner can click. This checklist takes about 5 minutes.

**Setup:** Chrome (or Edge) on Windows · open the beta at `http://localhost:5174` · create a new,
empty folder, e.g. `Documents\chnk-test` · never use a folder with real work in it.

| # | Do | Expect | Result |
|---|---|---|---|
| 1 | Profile → **Choose or open folder**, pick `chnk-test`, allow "Edit files" | Windows' own picker opens; Chrome asks to allow edits; status pill shows a **green dot · chnk-test — Saved to folder** | ☐ |
| 2 | Open `chnk-test` in File Explorer | Only one new subfolder: `chnk-it-workspace` (with `workspace.json` + `.json` files) | ☐ |
| 3 | Back in the app, rename a card | Chip top-right goes "Saving…" then "Saved to folder" | ☐ |
| 4 | Close the tab, reopen the beta | Folder reconnects by itself (no picker), same cards | ☐ |
| 5 | Chrome address bar → site settings → **File editing → Block**, reload | Chip says **Folder save paused**; your cards are still there | ☐ |
| 6 | Profile → **Retry folder save** | Chrome asks for permission again (only now, after your click) → allow → green "Saved to folder" | ☐ |
| 7 | (Removable disk, optional) connect a USB stick folder, then unplug it and edit a card | "Folder save paused" with a message; cards still in the browser; nothing crashes | ☐ |
| 8 | Profile → **Disconnect folder**, then rename a card | Status pill disappears; `workspace.json` in Explorer does **not** change; card keeps the new name after reload | ☐ |
| 9 | Firefox or Safari: open Profile | Button is disabled with "Folder autosave is available in Chrome and Edge" | ☐ |

Record: browser + version, Windows version, a screenshot of steps 1, 5 and 8.
Any ☐ that does not match → note what you saw; that's a defect.
