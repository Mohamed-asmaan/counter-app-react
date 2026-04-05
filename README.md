# Counter Application (useState)

**Repository:** [github.com/Mohamed-asmaan/counter-app-react](https://github.com/Mohamed-asmaan/counter-app-react)

**Live demo:** [counter-app-react-omega-woad.vercel.app](https://counter-app-react-omega-woad.vercel.app/)

```bash
git clone https://github.com/Mohamed-asmaan/counter-app-react.git
```

A small React app that practices the **`useState`** hook: a number in state, three controls (increment, decrement, reset), a rule that the count never goes below zero, and a status message when you are at that minimum.

## For batchmates — quick start

1. **Install dependencies** (Node.js required):

   ```bash
   npm install
   ```

2. **Run the dev server** (hot reload):

   ```bash
   npm run dev
   ```

   Open the URL Vite prints (usually `http://localhost:5173`).

3. **Production build** (optional):

   ```bash
   npm run build
   npm run preview
   ```

4. **Lint**:

   ```bash
   npm run lint
   ```

## Project layout

| Path | Role |
|------|------|
| `src/main.jsx` | Mounts React on `#root`. |
| `src/App.jsx` | Top-level layout; renders the counter. |
| `src/components/Counter.jsx` | State and UI for the counter. |
| `src/App.css` | Layout and styles for the counter card. |
| `src/index.css` | Global theme variables (light/dark). |

## Requirements checklist

- Functional component with **`useState`** for the count.
- **Increment** → +1, **Decrement** → −1 (stopped at 0), **Reset** → 0.
- Count **cannot go below zero** (logic + disabled decrement at 0).
- **Conditional message**: “Minimum limit reached” when count is 0.
- Basic styling: centered card, clear number, aligned buttons.

## Design decisions (why the code looks like this)

These choices are explained again in **comments inside the source files**.

1. **Updater form of `setState`**  
   `setCount((c) => c + 1)` uses the latest state when React batches updates. Same idea for decrement.

2. **Floor at zero in two ways**  
   - In `decrement`, `c > 0 ? c - 1 : 0` keeps state valid even if something else called the setter.  
   - `disabled={atMinimum}` on Decrement makes the control match the rule in the UI and avoids pointless clicks.

3. **`atMinimum` variable**  
   One boolean (`count === 0`) keeps JSX readable and avoids repeating `count === 0`.

4. **Hint “slot” instead of mounting/unmounting the message**  
   If the message only renders when `count === 0`, the line appears and disappears and the layout jumps (bad for readability and for metrics like CLS). We always reserve one line: real text at minimum, invisible placeholder otherwise.

5. **`aria-live="polite"` on the value**  
   Screen readers can announce count changes without being too aggressive.

6. **`role="status"` on the minimum message**  
   Treated as a live status region for assistive tech when the user hits the floor.

7. **Stable number width in CSS**  
   `tabular-nums` and `min-width: 3ch` reduce horizontal nudging when digits change (e.g. 9 → 10).

8. **`App` vs `Counter` split**  
   `Counter` owns behavior; `App` is a thin shell so you can reuse or test the counter easily.

## Stack

- React 19  
- Vite 8  

---

*EMC / state practice — Project 1: Counter Application*
