import "./Counter.css";
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);
  const MAX_COUNT = 10;
  const MIN_COUNT = -10;

  const addCount = () => {
    if (count < MAX_COUNT) {
      setCount(count + 1);
    }
  };

  const minusCount = () => {
    if (count > MIN_COUNT) {
      setCount(count - 1);
    }
  };

  const resetCount = () => {
    setCount(0);
  };

  const getCountColor = () => {
    if (count > 0) return "blue";
    if (count < 0) return "red";
    return "#333";
  };

  return (
    <div className="counter">
      <h1 className="count" style={{ color: getCountColor() }}>
        {count}
      </h1>
      <div className="buttons">
        <button onClick={minusCount} disabled={count === MIN_COUNT}>
          -
        </button>
        <button onClick={resetCount}>Reset</button>
        <button onClick={addCount} disabled={count === MAX_COUNT}>
          +
        </button>
      </div>
    </div>
  );
}

export default Counter;
