import React, { useState, useEffect, useRef } from "react";
import "./App.css";

export default function App() {
  const [answers, setAnswers] = useState([]);
  const [length, setLength] = useState("");
  const [boxes, setBoxes] = useState([]);
  const [results, setResults] = useState([]);
  const boxRefs = useRef([]); // Tạo một ref để lưu các ô input

  useEffect(() => {
    fetch("/dap_an_format.txt")
      .then((res) => res.text())
      .then((text) => {
        const lines = text.split("\n").map((line) => line.trim()).filter(Boolean);
        setAnswers(lines);
      });
  }, []);

  useEffect(() => {
    const num = parseInt(length);
    if (!isNaN(num) && num > 0) {
      setBoxes(Array(num).fill(""));
    } else {
      setBoxes([]);
    }
  }, [length]);

  const handleSearch = () => {
    if (!length || isNaN(length) || length === "0") {
      alert("Vui lòng nhập số ký tự hợp lệ.");
      return;
    }

    const pattern = boxes.map(char => char.trim() === "" ? "." : char.toUpperCase()).join("");
    const regex = new RegExp(`^${pattern}$`);

    const filtered = answers.filter((item) => {
      const [word, size] = item.split(" ");
      return (
        parseInt(size) === parseInt(length) &&
        regex.test(word.toUpperCase())
      );
    });

    setResults(filtered);
  };

  const handleLengthChange = (e) => {
    setLength(e.target.value);
  };

  const handleBoxChange = (e, index) => {
    const newBoxes = [...boxes];
    const value = e.target.value.slice(-1).toUpperCase();
    newBoxes[index] = value;
    setBoxes(newBoxes);

    // Tự động chuyển focus sang ô tiếp theo
    if (value && index < boxes.length - 1) {
      boxRefs.current[index + 1].focus();
    }
  };

  const handleClear = () => {
    setLength("");
    setBoxes([]);
    setResults([]);
  };

  return (
    <div className="app-container">
      <div className="main-content">
        <div className="search-box">
          <h2 className="title">
            <span className="emoji">🔎</span> Tìm đáp án
          </h2>
          <div className="input-group-vertical">
            <div className="length-input-container">
              <label htmlFor="length-input" className="input-label">Số ký tự:</label>
              <input
                id="length-input"
                type="number"
                placeholder="Ví dụ: 7"
                value={length}
                onChange={handleLengthChange}
                className="length-input"
              />
            </div>
            {boxes.length > 0 && (
              <div className="word-boxes-container">
                {boxes.map((char, index) => (
                  <input
                    key={index}
                    type="text"
                    maxLength="1"
                    value={char}
                    onChange={(e) => handleBoxChange(e, index)}
                    ref={el => boxRefs.current[index] = el} // Lưu ref của từng ô input
                    className="word-box"
                  />
                ))}
              </div>
            )}
          </div>
          <div className="button-group">
            <button onClick={handleClear} className="clear-button">
              Xóa tất cả
            </button>
            <button onClick={handleSearch} className="search-button">
              Tìm
            </button>
          </div>
        </div>
        <div className="results-container">
          <h3 className="list-title">Kết quả đã lọc</h3>
          <ul className="results-list-right">
            {results.length > 0 ? (
              results.map((res, idx) => (
                <li key={idx} className="result-item-right">
                  {res}
                </li>
              ))
            ) : (
              <li className="no-results-right">
                <span className="emoji">🤔</span> Không có kết quả
              </li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}