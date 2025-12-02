import { useEffect, useState } from "react";
import { genNewWinConditions } from "../utils";
import useNewBoardSize from "../hooks/useNewBoardSize";
import BoardIncrementSize from "./BordIncrementSize";
import Winner from "./Winner";

const BOARD_SIZE = 3;
const INITIAL_STATE = Array.from({ length: BOARD_SIZE * BOARD_SIZE }).fill(
  ""
) as string[];

const checkWinner = (
  player: "x" | "o",
  boardState: string[],
  winConditions: number[][],
  callback: (isWin: boolean) => void
) => {
  const plays: number[] = [];
  boardState.forEach((p, index) => p === player && plays.push(index));

  winConditions.forEach((winCondition) => {
    const isWin = winCondition
      .map((w) => plays.includes(w))
      .every((w) => w === true);

    if (isWin) callback(isWin);
  });
};

const checkPlayer = (p: boolean) => (p ? "x" : "o");

const Board = () => {
  const [boardState, setBoardState] = useState(INITIAL_STATE);
  const { size, handleNewSize } = useNewBoardSize(BOARD_SIZE);
  const [winConditions, setWinConditions] = useState(
    genNewWinConditions(BOARD_SIZE)
  );
  const [player, setPlayer] = useState(false);
  const [win, setWin] = useState(false);

  const handlePlayerCheck = (board: string[], index: number) => {
    const p = checkPlayer(player);

    const newBoard = [...board];
    newBoard[index] = p;
    setBoardState(newBoard);
    setPlayer((prev) => !prev);
  };

  useEffect(() => {
    if (boardState.join() === INITIAL_STATE.join()) return;

    const p = checkPlayer(!player);
    checkWinner(p, boardState, winConditions, (isWin) => setWin(isWin));
  }, [boardState, player]);

  useEffect(() => {
    const newBoardSize = Array.from({ length: size * size }).fill(
      ""
    ) as string[];

    setBoardState(newBoardSize);
    setWinConditions(genNewWinConditions(size));
  }, [size]);

  if (win) return <Winner player={checkPlayer(!player)} />;

  return (
    <>
      <BoardIncrementSize size={size} handleNewSize={handleNewSize} />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${size}, 1fr)`,
          width: `${size * 100}px`,
          height: `${size * 100}px`,
          gap: "10px",
        }}
      >
        {boardState.map((square, index) => (
          <button
            id={String(index)}
            onClick={() => handlePlayerCheck(boardState, index)}
            disabled={square !== ""}
            key={`board-square-${index}`}
          >
            {square}
          </button>
        ))}
      </div>
    </>
  );
};

export default Board;
