import React, { useState } from "react";
import "./App.css";

function App() {
  const data = [
    "React Tutorial",
    "React Native App",
    "Redux Guide",
    "JavaScript Basics",
    "Node.js Crash Course",
    "YouTube Clone",
    "Twitter UI",
    "Facebook Login Page",
    "Autosuggest Feature",
    "Coding Interview Prep"
  ];

  const [search, setSearch] = useState("");
  const [filtered, setFiltered] = useState([]);
  const [activeIndex, setActiveIndex] = useState(-1); 

  const handleChange = (e) => {
    const value = e.target.value.toLowerCase();
    setSearch(value);

    if (value) {
      const results = data.filter((item) =>
        item.toLowerCase().includes(value)
      );
      setFiltered(results);
      setActiveIndex(-1); 
    } else {
      setFiltered([]);
    }
  };

  const handleClick = (item) => {
    setSearch(item);
    setFiltered([]);
  };

  const handleKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      
      setActiveIndex((prev) =>
        prev < filtered.length - 1 ? prev + 1 : prev
      );
    } else if (e.key === "ArrowUp") {
      
      setActiveIndex((prev) => (prev > 0 ? prev - 1 : prev));
    } else if (e.key === "Enter") {
      
      if (activeIndex >= 0 && filtered[activeIndex]) {
        setSearch(filtered[activeIndex]);
        setFiltered([]);
        setActiveIndex(-1);
      }
    }
  };

  return (
    <div className="search-container">
      <input
        type="text"
        placeholder="Search..."
        value={search}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
      />
      {filtered.length > 0 && (
        <div className="suggestions">
          {filtered.map((item, index) => (
            <div
              key={index}
              className={`suggestion-item ${
                index === activeIndex ? "active" : ""
              }`}
              onClick={() => handleClick(item)}
            >
              {item}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
