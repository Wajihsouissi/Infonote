# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: core\accounts.spec.ts >> core: guest nesting limit (N) >> N2 a stack that fits still nests, and an account lifts the limit
- Location: e2e\scenarios\core\accounts.spec.ts:266:5

# Error details

```
Error: Timed out waiting for canvas state Mover nested in Target. Last state: 3 nodes / 0 edges — [{"id":"mover","type":"note","label":"Mover"},{"id":"target","type":"note","label":"Target"},{"id":"inner-1","type":"note","label":"Inner 1"}]
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]:
    - banner "Canvas workspace controls" [ref=e5]:
      - generic "Workspace navigation" [ref=e7]:
        - generic [ref=e8]:
          - button "Undo (Ctrl+Z)" [disabled] [ref=e9]
          - button "Redo (Ctrl+Y/Shift+Ctrl+Z)" [disabled] [ref=e15]
      - generic [ref=e21]:
        - status "Saved on this device" [ref=e22]
        - generic "Canvas utilities" [ref=e28]:
          - button "Back to the home page" [ref=e29] [cursor=pointer]
          - button "Backup and sign-in" [ref=e35] [cursor=pointer]
          - button "Switch to light mode" [ref=e41] [cursor=pointer]
          - button "Open Outline" [ref=e53] [cursor=pointer]
          - button "Open Keyboard Shortcuts" [ref=e59] [cursor=pointer]
    - generic [ref=e75]:
      - region "Home canvas" [active] [ref=e76]:
        - paragraph [ref=e77]: Use Tab to focus a card. Press Enter to enter a card's nested canvas, Alt plus Up Arrow to return, and Delete to review a card deletion.
        - status [ref=e78]
        - application [ref=e80]:
          - group [ref=e83]:
            - generic [ref=e87]:
              - generic [ref=e88]:
                - generic [ref=e90]:
                  - button "Change icon" [ref=e91] [cursor=pointer]
                  - textbox "Untitled" [ref=e98]: Mover
                - button "Add cover" [ref=e101] [cursor=pointer]
              - region "Read-only note content" [ref=e110]:
                - generic [ref=e111] [cursor=pointer]: Mover
            - toolbar "Node view options":
              - button "Side Panel (Left)"
              - button "Full Screen"
              - button "Center Peek"
              - button "Side Panel (Right)"
              - button "Open card"
            - generic "Drag to resize · double-click to fit content" [ref=e114]
          - navigation "Canvas location" [ref=e117]:
            - list [ref=e118]:
              - listitem [ref=e119]:
                - button "Canvas home" [disabled] [ref=e120]:
                  - generic [ref=e125]: Canvas
          - link "React Flow attribution" [ref=e127] [cursor=pointer]:
            - /url: https://reactflow.dev/attribution
            - text: React Flow
      - generic [ref=e130]:
        - button "Search notes" [ref=e131] [cursor=pointer]
        - generic [ref=e136]:
          - button "Add new note card" [ref=e137] [cursor=pointer]
          - button "Choose card type" [ref=e142] [cursor=pointer]
        - button "Browse blocks" [ref=e148] [cursor=pointer]
        - button "Open AI assistant" [ref=e156] [cursor=pointer]
  - generic:
    - generic:
      - generic "Workspace Navigator": Morgan Regior
      - generic:
        - button "Collapse all"
        - button "Close outline"
    - generic:
      - generic:
        - button "Add new"
        - generic: 0 items
      - generic:
        - textbox "Search outline..."
      - generic: No notes on canvas
      - generic:
        - button "Browse all"
  - generic:
    - button
  - generic:
    - generic:
      - generic: Pan canvas
      - generic:
        - generic:
          - generic: ↑
          - text: +
        - generic:
          - generic: ↓
          - text: +
        - generic:
          - generic: ←
          - text: +
        - generic: →
    - generic:
      - generic: Zoom in
      - generic: +
    - generic:
      - generic: Zoom out
      - generic: "-"
    - generic:
      - generic: Fit view
      - generic: "5"
    - generic:
      - generic: Focus selected node
      - generic: F
    - generic:
      - generic: Create a new text node
      - generic: Enter
    - generic:
      - generic: Delete selected node(s)
      - generic:
        - generic:
          - generic: Del
          - text: +
        - generic: Bksp
    - generic:
      - generic: Open slash command menu
      - generic: /
    - generic:
      - generic: Undo
      - generic:
        - generic:
          - generic: Ctrl
          - text: +
        - generic: Z
    - generic:
      - generic: Redo
      - generic:
        - generic:
          - generic: Ctrl
          - text: +
        - generic:
          - generic: Shift
          - text: +
        - generic: Z
    - generic:
      - generic: Redo (alt)
      - generic:
        - generic:
          - generic: Ctrl
          - text: +
        - generic: "Y"
    - generic:
      - generic: Create new block below
      - generic: Enter
    - generic:
      - generic: Delete empty block
      - generic: Bksp
    - generic:
      - generic: Navigate between blocks
      - generic:
        - generic:
          - generic: ↑
          - text: +
        - generic: ↓
    - generic:
      - generic: Move block up
      - generic:
        - generic:
          - generic: Ctrl
          - text: +
        - generic:
          - generic: Shift
          - text: +
        - generic: ↑
    - generic:
      - generic: Move block down
      - generic:
        - generic:
          - generic: Ctrl
          - text: +
        - generic:
          - generic: Shift
          - text: +
        - generic: ↓
    - generic:
      - generic: Duplicate block
      - generic:
        - generic:
          - generic: Ctrl
          - text: +
        - generic: D
    - generic:
      - generic: Copy selected blocks
      - generic:
        - generic:
          - generic: Ctrl
          - text: +
        - generic: C
    - generic:
      - generic: Cut selected blocks
      - generic:
        - generic:
          - generic: Ctrl
          - text: +
        - generic: X
    - generic:
      - generic: Paste blocks
      - generic:
        - generic:
          - generic: Ctrl
          - text: +
        - generic: V
    - generic:
      - generic: Open block menu
      - generic:
        - generic:
          - generic: Ctrl
          - text: +
        - generic: /
    - generic:
      - generic: Add block below
      - generic:
        - generic:
          - generic: Ctrl
          - text: +
        - generic: Enter
    - generic:
      - generic: Indent block
      - generic: Tab
    - generic:
      - generic: Unindent block
      - generic:
        - generic:
          - generic: Shift
          - text: +
        - generic: Tab
    - generic:
      - generic: Add/remove from selection
      - generic:
        - generic:
          - generic: Shift
          - text: +
        - generic: Click
    - generic:
      - generic: Select all on this canvas
      - generic:
        - generic:
          - generic: Ctrl
          - text: +
        - generic: A
    - generic:
      - generic: Box select
      - generic:
        - generic:
          - generic: Ctrl
          - text: +
        - generic: Drag
    - generic:
      - generic: Duplicate selected
      - generic:
        - generic:
          - generic: Ctrl
          - text: +
        - generic: D
    - generic:
      - generic: Copy selected cards
      - generic:
        - generic:
          - generic: Ctrl
          - text: +
        - generic: C
    - generic:
      - generic: Cut selected cards
      - generic:
        - generic:
          - generic: Ctrl
          - text: +
        - generic: X
    - generic:
      - generic: Paste cards
      - generic:
        - generic:
          - generic: Ctrl
          - text: +
        - generic: V
    - generic:
      - generic: Toggle linking mode
      - generic: L
    - generic:
      - generic: Close panel / blur field
      - generic: Esc
    - generic:
      - generic: Open keyboard shortcuts
      - generic: K
    - generic:
      - generic: Toggle outline panel
      - generic: T
    - generic:
      - generic: Toggle search
      - generic:
        - generic:
          - generic: Ctrl
          - text: +
        - generic: F
    - generic:
      - generic: Open blocks menu
      - generic: B
    - generic:
      - generic: Open views menu
      - generic: V
    - generic:
      - generic: Add new note card
      - generic:
        - generic:
          - generic: Ctrl
          - text: +
        - generic: "N"
```

# Test source

```ts
  1   | import type { Page } from '@playwright/test';
  2   | 
  3   | /**
  4   |  * State oracle for canvas scenarios.
  5   |  *
  6   |  * The app exposes its real Zustand instance in development for QA. Reading it
  7   |  * gives tests an authoritative view without reintroducing a hidden IndexedDB
  8   |  * persistence layer merely to observe test state.
  9   |  */
  10  | 
  11  | export interface CanvasStateNode {
  12  |     id: string;
  13  |     type?: string;
  14  |     parentId?: string | null;
  15  |     position?: { x: number; y: number };
  16  |     style?: { width?: number; height?: number };
  17  |     measured?: { width?: number; height?: number };
  18  |     data?: {
  19  |         label?: string | null;
  20  |         content?: unknown;
  21  |         description?: string | null;
  22  |         icon?: string | null;
  23  |         color?: string | null;
  24  |         metadata?: Record<string, unknown>;
  25  |         [key: string]: unknown;
  26  |     };
  27  | }
  28  | 
  29  | export interface CanvasStateEdge {
  30  |     id: string;
  31  |     source: string;
  32  |     target: string;
  33  |     [key: string]: unknown;
  34  | }
  35  | 
  36  | export interface CanvasState {
  37  |     nodes: CanvasStateNode[];
  38  |     edges: CanvasStateEdge[];
  39  |     observedAt: number;
  40  | }
  41  | 
  42  | type AppStore = {
  43  |     getState: () => {
  44  |         nodes: CanvasStateNode[];
  45  |         edges: CanvasStateEdge[];
  46  |         loadGraph: (nodes: CanvasStateNode[], edges: CanvasStateEdge[]) => void;
  47  |     };
  48  | };
  49  | 
  50  | /** Reads the canvas currently held by the application, or null before it boots. */
  51  | export async function readCanvasState(page: Page): Promise<CanvasState | null> {
  52  |     return page.evaluate(() => {
  53  |         const store = (window as unknown as { __appStore?: AppStore }).__appStore;
  54  |         if (!store) return null;
  55  |         const { nodes, edges } = store.getState();
  56  |         return { nodes, edges, observedAt: Date.now() };
  57  |     }) as Promise<CanvasState | null>;
  58  | }
  59  | 
  60  | /** Loads a canvas directly through the product's graph-loading path. */
  61  | export async function seedCanvasState(page: Page, nodes: CanvasStateNode[], edges: CanvasStateEdge[] = []): Promise<void> {
  62  |     await page.waitForFunction(() => Boolean((window as unknown as { __appStore?: AppStore }).__appStore));
  63  |     await page.evaluate(({ nodes: nextNodes, edges: nextEdges }) => {
  64  |         const store = (window as unknown as { __appStore?: AppStore }).__appStore;
  65  |         store?.getState().loadGraph(nextNodes, nextEdges);
  66  |     }, { nodes, edges });
  67  | }
  68  | 
  69  | /** Builds `count` plain note cards laid out on a grid, ready for loading. */
  70  | export function makeCards(count: number, prefix = 'Seeded'): CanvasStateNode[] {
  71  |     const COLUMNS = 8;
  72  |     return Array.from({ length: count }, (_, i) => ({
  73  |         id: `seed-${i}`,
  74  |         type: 'note',
  75  |         position: { x: (i % COLUMNS) * 500, y: Math.floor(i / COLUMNS) * 500 },
  76  |         style: { width: 432, height: 432 },
  77  |         data: {
  78  |             label: `${prefix} ${i}`,
  79  |             content: [{ id: `seed-block-${i}`, type: 'text', content: `Body of card ${i}` }],
  80  |             viewMode: 'expanded',
  81  |             icon: 'FileText',
  82  |         },
  83  |     }));
  84  | }
  85  | 
  86  | /** Polls live state until `predicate` holds, with an actionable failure. */
  87  | export async function waitForCanvasState(
  88  |     page: Page,
  89  |     predicate: (state: CanvasState) => boolean,
  90  |     what = 'condition',
  91  |     timeout = 15_000,
  92  | ): Promise<CanvasState> {
  93  |     const deadline = Date.now() + timeout;
  94  |     let last: CanvasState | null = null;
  95  |     while (Date.now() < deadline) {
  96  |         last = await readCanvasState(page);
  97  |         if (last && predicate(last)) return last;
  98  |         await page.waitForTimeout(100);
  99  |     }
> 100 |     throw new Error(
      |           ^ Error: Timed out waiting for canvas state Mover nested in Target. Last state: 3 nodes / 0 edges — [{"id":"mover","type":"note","label":"Mover"},{"id":"target","type":"note","label":"Target"},{"id":"inner-1","type":"note","label":"Inner 1"}]
  101 |         `Timed out waiting for canvas state ${what}. Last state: ` +
  102 |         (last
  103 |             ? `${last.nodes.length} nodes / ${last.edges.length} edges — ` +
  104 |               JSON.stringify(last.nodes.map((node) => ({ id: node.id.slice(0, 8), type: node.type, label: node.data?.label })))
  105 |             : 'app store unavailable'),
  106 |     );
  107 | }
  108 | 
  109 | /** Cards only — the app counts `note` nodes against the anonymous quota. */
  110 | export const cards = (state: CanvasState): CanvasStateNode[] =>
  111 |     state.nodes.filter((node) => node.type === 'note');
  112 | 
  113 | /** Nodes living on one canvas (root canvas = `null` parent). */
  114 | export const nodesOnCanvas = (state: CanvasState, parentId: string | null = null): CanvasStateNode[] =>
  115 |     state.nodes.filter((node) => (node.parentId ?? null) === parentId);
  116 | 
  117 | export const nodeByLabel = (state: CanvasState, label: string): CanvasStateNode | undefined =>
  118 |     state.nodes.find((node) => node.data?.label === label);
  119 | 
  120 | /** Every scrap of text a node carries, flattened for content assertions. */
  121 | export function nodeText(node: CanvasStateNode): string {
  122 |     const out: string[] = [];
  123 |     const walk = (value: unknown) => {
  124 |         if (typeof value === 'string') out.push(value);
  125 |         else if (Array.isArray(value)) value.forEach(walk);
  126 |         else if (value && typeof value === 'object') Object.values(value).forEach(walk);
  127 |     };
  128 |     walk(node.data);
  129 |     return out.join('\n');
  130 | }
  131 | 
```