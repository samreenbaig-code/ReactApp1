import { useState, useEffect } from "react";

// Define session type
interface Session {
  task: string;
  duration: number;
}

function App() {
  // State variables
  const [task, setTask] = useState("");
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [sessions, setSessions] = useState<Session[]>([]);

  // Timer logic (runs every second when active)
  useEffect(() => {
    let timer: number;

    if (isRunning) {
      timer = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }

    return () => clearInterval(timer);
  }, [isRunning]);

  // Format time (MM:SS)
  const formatTime = (sec: number) => {
    const minutes = Math.floor(sec / 60);
    const seconds = sec % 60;
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };

  // Start session
  const startSession = () => {
    if (!task.trim()) return; // prevent empty task
    setSeconds(0);
    setIsRunning(true);
  };

  // Stop session and save it
  const stopSession = () => {
    setIsRunning(false);

    const newSession: Session = {
      task,
      duration: seconds,
    };

    setSessions([...sessions, newSession]);

    // Reset
    setTask("");
    setSeconds(0);
  };

  return (
    <div className="container">
      <h1 className="title">⚡ Focus Tracker</h1>

      {/* Main Card */}
      <div className="card">
        <input
          type="text"
          placeholder="Enter your task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
          className="input"
        />

        {/* Buttons */}
        <div className="buttons">
          <button
            onClick={startSession}
            disabled={isRunning}
            className="start"
          >
            Start
          </button>

          <button
            onClick={stopSession}
            disabled={!isRunning}
            className="stop"
          >
            Stop
          </button>
        </div>

        {/* Timer */}
        <h2 className="timer">{formatTime(seconds)}</h2>
      </div>

      {/* Completed Sessions */}
      <div className="sessions">
        <h3>Completed Sessions</h3>

        {sessions.length === 0 && <p>No sessions yet...</p>}

        {sessions.map((session, index) => (
          <div key={index} className="session-card">
            <span>{session.task}</span>
            <span>{formatTime(session.duration)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;