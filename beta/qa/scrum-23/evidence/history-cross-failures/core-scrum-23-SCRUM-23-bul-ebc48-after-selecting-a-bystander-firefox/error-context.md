# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: core\scrum-23.spec.ts >> SCRUM-23 bulk canvas workflows >> SCRUM-88 history keeps selection valid after paste Undo/Redo and deletion Undo after selecting a bystander
- Location: e2e\scenarios\core\scrum-23.spec.ts:475:5

# Error details

```
TimeoutError: locator.click: Timeout 15000ms exceeded.
Call log:
  - waiting for locator('.react-flow__node[data-id="seed-0"]').locator('.interaction-overlay')
    - locator resolved to <div aria-hidden="true" class="interaction-overlay custom-drag-handle _surface_1b128_8"></div>
  - attempting click action
    - scrolling into view if needed
    - done scrolling
    - forcing action
    - performing click action

```

```
Tearing down "context" exceeded the test timeout of 60000ms.
```