export const getGameScore = (arr) => {
  const winningCombinations = [
    // Rows
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],

    // Columns
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],

    // Diagonals
    [0, 4, 8],
    [2, 4, 6],
  ];

  for (const [a, b, c] of winningCombinations) {
    if (arr[a] === "") continue;

    if (arr[a] === arr[b] && arr[b] === arr[c]) {
      return arr[a];
    }
  }

  const isDraw = arr.every((cell) => cell !== "");

  if (isDraw) {
    return "Draw";
  }

  return "";
};