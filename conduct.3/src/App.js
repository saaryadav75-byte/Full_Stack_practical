import React, { useState } from "react";

// Child Component
function Child({ message, count }) {
  return (
    <div style={{ border: "1px solid black", padding: "10px", marginTop: "20px" }}>
      <h2>Child Component</h2>
      <p><b>Message from Parent:</b> {message}</p>
      <p><b>Count from Parent:</b> {count}</p>
    </div>
  );
}

// Parent Component
function App() {
  const [message, setMessage] = useState("Hello from Parent");
  const [count, setCount] = useState(0);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Parent Component</h1>

      {/* Buttons to update parent state */}
      <button onClick={() => setMessage("Message Updated!")}>
        Update Message
      </button>

      <br /><br />

      <button onClick={() => setCount(count + 1)}>
        Increment Count
      </button>

      {/* Passing data to child using props */}
      <Child message={message} count={count} />
    </div>
  );
}

export default App;
