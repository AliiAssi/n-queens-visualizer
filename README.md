# N-Queens

The N-Queens puzzle asks you to place N queens on an N by N chessboard so that none of them can attack another. Enter a board size from 1 to 20, and this React app finds a solution and draws it.

```
. Q . .
. . . Q
Q . . .
. . Q .
```

*A solution for N = 4.*

## How it works

The solver uses **backtracking**. It places one queen per row, in the first column where no earlier queen can attack it. If a row has no safe column, it goes back to the previous row and tries the next option there.

Sizes 2 and 3 have no solution, and the app says so.

The solver is in [`src/logic/algorithm.js`](src/logic/algorithm.js), with no libraries.

## Run it

```bash
git clone https://github.com/AliiAssi/n-queens-ai-visualization.git
cd n-queens-ai-visualization
npm install
npm start
```

Then open http://localhost:3000. To run the tests:

```bash
npm test
```
