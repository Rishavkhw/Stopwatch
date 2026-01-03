import "./App.css";
import { useEffect, useState } from "react";

function App() {
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    let interval;
    if (running) {
      interval = setInterval(() => {
        setTime((prevTime) => prevTime + 10);
      }, 10);
    } else if (!running) {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [running]);

  return (
    <div className="text-center mt-20 space-y-7 border-2 rounded-4xl border-gray-800 p-10 w-80 mx-auto">
      <h1 className="text-2xl font-bold text-center">StopWatch</h1>
      <div className="text-xl font-semibold border-2 rounded-3xl border-gray-800 inline-block p-3 w-48">
        <span>{("0" + Math.floor((time / 60000) % 60)).slice(-2)}:</span>
        <span>{("0" + Math.floor((time / 1000) % 60)).slice(-2)}:</span>
        <span>{("0" + Math.floor((time / 10) % 100)).slice(-2)}</span>
      </div> <br />
      <div className="space-x-4 text-2xl font-semibold">
        {running ? (
          <button className="border-2 rounded-2xl border-yellow-600 py-2 px-4"
            onClick={() => {
              setRunning(false);
            }}
          >
            Stop
          </button>
        ) : (
          <button className="border-2 rounded-2xl border-yellow-600 py-2 px-4"
            onClick={() => {
              setRunning(true);
            }}
          >
            Start
          </button>
        )}

        <button className="border-2 rounded-2xl border-yellow-600 py-2 px-3"
          onClick={() => {
            setTime(0);
          }}
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default App;
