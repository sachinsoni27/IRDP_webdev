 /*import { useState } from "react";
 import Modal from "./modal";

function FavoriteColor() {
  const [color, setColor] = useState("green");
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div
      style={{
        backgroundColor: color === "blue" ? "yellow" : "white",
        minHeight: "100vh",
      }}
    >
      <h1>My favorite color is {color}!</h1>

      <button onClick={() => setIsModalOpen(true)} className="px-4 py-2 bg-blue-500 text-white rounded">
        Open Modal
      </button>

      <button /*onClick={() => setColor("blue")}  */ /*onClick={() => setColor(color === "blue" ? "green" : "blue")}>
        Click
      </button>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Notice"
        footer={
          <>
            <button onClick={() => setIsModalOpen(false)} className="px-4 py-2 border rounded">Close</button>
          </>
        }
      >
        <p>This is a modal connected to App.jsx.</p>
      </Modal>
    </div>
  );
}

export default FavoriteColor;  */


import { useState } from "react";

function App() {
  const [seconds, setSeconds] = useState(0);
  const [id, setTimerId] = useState(null);

  function startTimer() {
    if (id) return;

    const timerId = setInterval(() => {
      setSeconds((prev) => {
        if (prev >= 10) {
          clearInterval(timerId);
          setTimerId(null);
          return prev;
        }
        return prev + 1;
      });
    }, 1000);

    setTimerId(timerId);
  }

  function stopTimer() {
    if (id) {
      clearInterval(id);
      setTimerId(null);
    }
  }

  function resetTimer() {
    if (id) {
      clearInterval(id);
      setTimerId(null);
    }
    setSeconds(0);
  }

  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  return (
    <div>
      <h1>MetaUpSpace</h1>

      <h2>
        {String(hours).padStart(2, "0")}:
        {String(minutes).padStart(2, "0")}:
        {String(secs).padStart(2, "0")}
      </h2>

      <button onClick={startTimer}>Start</button>
      <button onClick={stopTimer}>Stop</button>
      <button onClick={resetTimer}>Reset</button>
    </div>
  );
}

export default App;