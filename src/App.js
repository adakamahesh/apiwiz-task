import React, { useState } from "react";
import JsonTree from "./JsonTree";
import "./index.css";

function App() {
  const [jsonInput, setJsonInput] = useState(`{
  "user": {
    "name": "Alice",
    "age": 25,
    "address": { "city": "London", "zip": "E1 6AN" }
  },
  "items": [
    { "name": "Book", "price": 12.99 },
    { "name": "Pen", "price": 2.5 }
  ]
}`);
  const [jsonData, setJsonData] = useState(null);
  const [searchPath, setSearchPath] = useState("");
  const [message, setMessage] = useState("");

  const handleVisualize = () => {
    try {
      const parsed = JSON.parse(jsonInput);
      setJsonData(parsed);
      setMessage("");
    } catch (e) {
      setMessage("Invalid JSON format!");
    }
  };

  const handleSearch = (path) => {
    setSearchPath(path);
  };

  return (
    <div className="container">
      <div className="left-panel">
        <h2>JSON Input</h2>
        <textarea
          value={jsonInput}
          onChange={(e) => setJsonInput(e.target.value)}
          placeholder="Enter JSON here..."
        ></textarea>
        <div className="tree-buttion">
          <button onClick={handleVisualize} >Generate Tree</button>
          <button
            onClick={() => {
              setJsonInput("");
              setJsonData(null);
              setSearchPath("");
              setMessage("");
            }}
          >
            Clear Data
          </button>
        </div>
      </div>

      {jsonData ? (
        <div className="right-panel">
          <input
            type="text"
            placeholder="Search (e.g. $.user.name)"
            value={searchPath}
            onChange={(e) => setSearchPath(e.target.value)}
            className="search"
          />
          <p className="message">{message}</p>

          <JsonTree data={jsonData} searchPath={searchPath} setMessage={setMessage} />
        </div>
      ) : (
  <div className="right-panel">
    <p style={{ color: "#888", textAlign: "center", marginTop: "20px" }}>
      Please click <strong>Generate Tree</strong> to visualize JSON data.
    </p>
  </div>
)}
    </div>
  );
}

export default App;