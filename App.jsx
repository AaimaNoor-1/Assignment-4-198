import React, { useState, useEffect } from "react";

function App() {
  const [loginState, setLoginState] = useState(false);
  const [clickNumber, setClickNumber] = useState(0);
  const [darkState, setDarkState] = useState(false);
  const [feedbackInput, setFeedbackInput] = useState("");

  useEffect(() => {
    console.log("Component Initialized");
  }, []);

  return (
    <div
      style={{
        backgroundColor: darkState ? "#2c2c2c" : "#f0f0f0",
        color: darkState ? "#fff" : "#000",
        minHeight: "100vh",
        padding: "20px",
        textAlign: "center"
      }}
    >
      <h1>React Student Panel</h1>

      <h2>{loginState ? "Access Granted" : "Access Denied"}</h2>
      <button onClick={() => setLoginState(!loginState)}>
        Toggle Access
      </button>

      <hr />

      <h2>Click Total: {clickNumber}</h2>
      <button onClick={() => setClickNumber(clickNumber + 1)}>
        Press
      </button>

      <hr />

      <button onClick={() => setDarkState(!darkState)}>
        Toggle Theme
      </button>

      <hr />

      <input
        type="text"
        placeholder="Enter message"
        value={feedbackInput}
        onChange={(e) => setFeedbackInput(e.target.value)}
      />
      <p>{feedbackInput}</p>
    </div>
  );
}

export default App;

