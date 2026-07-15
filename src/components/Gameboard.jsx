import { useEffect, useState } from "react";
import { getGameScore } from "../utils/getGameScore";
import { getWinner } from "../utils/getWinner";
import { PLAYER_SYMBOLS, SIZE } from "../constants";
import TargetCursor from "../component/TargetCursor";

const Gameboard = () => {
  const [arr, setArr] = useState(new Array(SIZE * SIZE).fill(""));
  const [player, setPlayer] = useState(PLAYER_SYMBOLS.PLAYER_1);
  const [winner, setWinner] = useState("");

  useEffect(() => {
    const gameWinner = getGameScore(arr);
    setWinner(getWinner(gameWinner, PLAYER_SYMBOLS));
  }, [arr]);

  function reset() {
    setArr(new Array(SIZE * SIZE).fill(""));
    setPlayer(PLAYER_SYMBOLS.PLAYER_1);
    setWinner("");
  }

  function markBox(clickedIndex) {
    if (winner !== "") return;

    if (arr[clickedIndex] !== "") return;

    setArr((prev) =>
      prev.map((cell, index) => (index === clickedIndex ? player : cell)),
    );

    setPlayer((prev) =>
      prev === PLAYER_SYMBOLS.PLAYER_1
        ? PLAYER_SYMBOLS.PLAYER_2
        : PLAYER_SYMBOLS.PLAYER_1,
    );
  }

  return (
    <div className="flex flex-col items-center gap-5">
      <h1 className="text-2xl font-bold">
        {winner !== ""
          ? winner
          : player === PLAYER_SYMBOLS.PLAYER_1
            ? "Player 1 Turn"
            : "Player 2 Turn"}
      </h1>

      <div className="grid grid-cols-3">
        {arr.map((val, index) => {
          const row = Math.floor(index / SIZE);
          const col = index % SIZE;

          return (
            <>
            <TargetCursor
              spinDuration={2}
              hideDefaultCursor
              parallaxOn
              hoverDuration={0.2}
              cursorColor="#ffffff"
              cursorColorOnTarget="#B497CF"
            />
              <button
                key={index}
                onClick={() => markBox(index)}
                disabled={val !== "" || winner !== ""}
                className={`
                w-20 h-20 text-3xl font-bold
                cursor-target
              rounded-md
                border-dashed
                ${col === SIZE - 1 ? "border-r-0" : "border-r-2"}
                ${row === SIZE - 1 ? "border-b-0" : "border-b-2"}
                disabled:cursor-not-allowed
              `}
              >
                {val}
              </button>
           </>
          );
        })}
      </div>

      <button
        className="border-2 border-purple-600 cursor-target  rounded-md p-4 font-bold hover:bg-amber-500"
        onClick={reset}
      >
      </button>

      
    </div>
  );
};

export default Gameboard;
