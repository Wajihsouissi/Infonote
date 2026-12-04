# SCRUM-130 — Required manual evidence

Status: **not executed**. Native app/OS IME and assistive-technology control is unavailable through this session's browser automation. CDP composition and synthetic events are separately identified in automated results and do not satisfy this manual gate.

Use an isolated synthetic workspace; record OS version, browser/version, keyboard/IME version, screen reader/version, candidate source hash, outcome and screenshots or recording. Do not use personal content or cloud authentication.

1. Enable a real Japanese, Chinese or Korean OS IME. In a note paragraph, compose a phrase, move through candidates, confirm with Enter and continue typing. Confirm one block, one confirmed copy of the phrase and stable focus. Repeat in a heading, toggle header, code block and nested column editor.
2. Cancel a composition with Escape; verify the menu/canvas does not consume it and text is not unexpectedly deleted or split. Confirm using mouse selection in the IME candidate window as well as keyboard Enter.
3. During a composition, switch between two cards and between parent/nested editors. Record the OS's commit/cancel behavior, check the final stored text occurs once, then reload after Saved on this device. No lost or duplicated confirmed text, stale editor interception or focus trapped in a removed host is acceptable.
4. With a real screen reader, navigate to the editor/grip and slash search. Verify understandable names, listbox/options, expanded toggle state and keyboard operation. Cancel empty-result search and resume typing. Exercise selection/copy/delete/Undo and confirm that focus is announced in the correct document.
5. Repeat at the user's normal zoom and with reduced motion. Verify focus remains visible and the composition candidate UI is usable. Note any browser/IME-specific limitation rather than generalizing one successful platform.

SCRUM-130 must not be marked Done until the required manual evidence and its linked-PR Definition of Done are satisfied. The other subtasks can be reviewed independently.

## Real Safari native clipboard

Windows WebKit 26.5 reproduces an engine-port limitation: ordinary native input copy/paste works, but data written by custom native clipboard handlers returns empty on paste. The isolated current-engine proof is `webkit-native-clipboard-probe.json`. Adapter contracts remain runnable; a skipped native case is not a native clipboard pass.

On actual macOS/iOS Safari, copy/cut/paste formatted selected blocks, a collapsed toggle branch, nested columns and a large multilingual payload. Paste external rich content as well as plain text. Verify formatting, descendants, independent identities, accepted cut behavior and Undo/Redo. Record Safari/OS versions and candidate identity. No macOS/iOS clipboard validation is claimed from Windows WebKit.
