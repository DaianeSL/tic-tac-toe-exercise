import type { FC } from "react";

const BoardIncrementSize: FC<{
  size: number;
  handleNewSize: (size: number) => void;
}> = ({ size, handleNewSize }) => {
  return (
    <div>
      <h2 style={{ margin: "0px" }}>Board size:</h2>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: "20px",
          gap: "10px",
        }}
      >
        <button
          onClick={() => handleNewSize(size - 1)}
          style={{
            width: "40px",
            height: "40px",
            lineHeight: "0px",
          }}
        >
          -
        </button>
        {size}
        <button
          onClick={() => handleNewSize(size + 1)}
          style={{
            width: "40px",
            height: "40px",
            lineHeight: "0px",
          }}
        >
          +
        </button>
      </div>
    </div>
  );
};

export default BoardIncrementSize;
