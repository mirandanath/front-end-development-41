import { useState } from "react";

export default function StatePage() {
  const [counter, setCounter] = useState<number>(0);

  const addCounter = () => {
    setCounter((prev) => prev + 1);
  };

  return (
    <>
      <div className="flex justify-center items-center gap-3">
        <h1 className="text-2xl">{counter}</h1>
        <button className="btn bg-green-500 text-white" onClick={addCounter}>
          Add
        </button>
      </div>
      <div className="absolute bottom-0 left-0">
        <a href="/">Back to Main Menu</a>
      </div>
    </>
  );
}
