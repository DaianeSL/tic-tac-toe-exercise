import { useState } from "react";

const useNewBoardSize = (s: number) => {
  const [size, setSize] = useState(s);

  const handleNewSize = (newSize: number) => {
    setSize(newSize);
  };

  return { size, handleNewSize };
};

export default useNewBoardSize;
