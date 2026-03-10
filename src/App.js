import { useState } from "react";
import "./App.css";

const App = () => {
    const [stepCount, setStepCount] = useState(1);
    const [count, setCount] = useState(0);

    function reset() {
        setStepCount(1);
        setCount(0);
    }

    const date = new Date("june 21 2027");
    date.setDate(date.getDate() + count);

    return (
        <div className="app">
            <input
                type="range"
                min="1"
                max="10"
                value={stepCount}
                onChange={(e) => setStepCount(+e.target.value)}
            />{" "}
            {stepCount}{" "}
            <div>
                <button onClick={() => setCount(count - stepCount)}> - </button>{" "}
                <input
                    value={count}
                    onChange={(e) => setCount(+e.target.value)}
                ></input>{" "}
                <button onClick={() => setCount(count + stepCount)}>
                    {" "}
                    +{" "}
                </button>{" "}
            </div>{" "}
            <span>
                {" "}
                {count === 0
                    ? "Today is "
                    : count > 0
                      ? `${count} days from today is `
                      : `${Math.abs(count)} days ago was`}{" "}
            </span>{" "}
            <span> {date.toDateString()} </span>
            {count !== 0 ? <button onClick={reset}> Reset </button> : null}{" "}
        </div>
    );
};

export default App;
