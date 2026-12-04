# Chnk it beta — native FigCraft library

Open **Chnk-it-Beta-Design-System.figcraft** in the installed FigCraft desktop app. Start on **Start here & checklist**, then browse the other ten pages. Insert from Assets, change variant properties, edit exposed text, swap icons, and set the parent frame's Theme mode to Ink or Paper.

This is a source-derived application library: 42 families / 326 variants, 44 vector masters, 278 original CSS tokens, native modes and aliases, shared styles, auto layout, slots and source connections. The file also contains proposed consolidation components. The application code has not been migrated by this task.

Read **CHECKLIST.md** for remaining code adoption and detailed feature work. Outfit is retained in the file but unavailable in this PC's current FigCraft font inventory; typography renders with a fallback until Outfit is installed.

The deliverable passed 58 checks recorded in **validation.json**, including native variants, linked instances, semantic mode resolution, text/boolean properties, icon defaults, spinner preservation and frame overflow checks. Images were reviewed across the coherent library pages and the corrected compositions.

Rebuild from the repository root with the existing Node dependencies and installed FigCraft CLI:

```powershell
node design/figcraft-system/extract.mjs
node design/figcraft-system/build.mjs
& 'C:/Program Files/FigCraft/figcraft-cli.exe' convert 'design/figcraft-system/Chnk-it-Beta-Design-System.figcraft' 'design/figcraft-system/document.json'
node design/figcraft-system/finalize.mjs
& 'C:/Program Files/FigCraft/figcraft-cli.exe' convert 'design/figcraft-system/Chnk-it-Beta-Design-System.figcraft' 'design/figcraft-system/document.json'
node design/figcraft-system/validate.mjs
```

`build.mjs --resume` continues from the last saved phase. `state.json` holds returned native IDs. Finalization changes are explicit and safe to replay on the unmodified generated file; regenerate before running it again on a manually edited file. Keep your edited design copy separately before rebuilding.
