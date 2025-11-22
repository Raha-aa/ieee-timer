import { useState, useEffect } from "react";

function Timer({ title }) {
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  const [savedMinutes, setSavedMinutes] = useState(0);
  const [savedSeconds, setSavedSeconds] = useState(0);

  useEffect(() => {
    let timer;

    if (isRunning) {
      timer = setInterval(() => {
        if (minutes === 0 && seconds === 0) {
          setIsRunning(false);
        } else if (seconds === 0) {
          setMinutes(minutes - 1);
          setSeconds(59);
        } else {
          setSeconds(seconds - 1);
        }
      }, 1000);
    }

    return () => clearInterval(timer);
  }, [isRunning, minutes, seconds]);

  const handleStart = () => {
    setSavedMinutes(minutes);
    setSavedSeconds(seconds);
    setIsRunning(true);
  };

  const handleReset = () => {
    setMinutes(savedMinutes);
    setSeconds(savedSeconds);
    setIsRunning(false);
  };

  return (
    <div className="container">
      <h1 className="title">{title} ⏳</h1>

      <h2 className="time">
        {String(minutes).padStart(2, "0")} :
        {String(seconds).padStart(2, "0")}
      </h2>

      <div className="buttons">
        <button onClick={() => setMinutes(minutes + 1)}>دقيقة +</button>
        <button onClick={() => minutes > 0 && setMinutes(minutes - 1)}>
          دقيقة -
        </button>
        <button onClick={() => setSeconds(seconds + 10)}>ثواني 10 +</button>
        <button onClick={() => seconds >= 10 && setSeconds(seconds - 10)}>
          ثواني 10 -
        </button>
      </div>

      <div className="control">
        <button onClick={handleStart}>▶️ Start</button>
        <button onClick={handleReset}>🔄 Reset</button>
      </div>
    </div>
  );
}

export default Timer;
