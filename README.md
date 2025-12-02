**Tic‑Tac‑Toe — Resizable Board (Vite + React + TS)**

A small, local Tic‑Tac‑Toe exercise tutorial

- **Tech**: `Vite`, `React`, `TypeScript`
- **Idea**: I started by hardcoding win-lines for a 3×3 board (e.g. `[0,1,2]`, `[0,4,8]`) to validate the array layout, then generalized using index math so the same logic works for any `n×n` board.

- **How it scales**:

  - Rows: index = `r * n + c`
  - Columns: index = `r + c * n`
  - Main diagonal: index = `i * (n + 1)`
  - Anti-diagonal: index = `(i + 1) * (n - 1)`

- **Features**:

  - Resizable board (change `n` and the win lines are generated automatically)
  - Clear separation of UI and logic so win-line generation is easy to test

- **Run**:

```bash
npm i
npm run dev
```

- **Key files**:

  - `src/components/Board.tsx` — main board rendering and click handling
  - `src/components/BordIncrementSize.tsx` — board-size controls
  - `src/components/Winner.tsx` — win/score display
  - `src/hooks/useNewBoardSize.ts` — resizing logic
  - `src/utils.ts` — win-line generation and helpers

- **Notes**: Hard-coding helped me quickly validate my assumptions. Once the index patterns became clear, building the mathematical expressions was actually pretty fun.
