import React from "react";
import type { HistoryProps } from "../types/HistoryInterface";

const History: React.FC<HistoryProps> = ({ history }) => {
  return (
    <div className="calculator-history">
      <h4>History</h4>
      {history.length === 0 ? (
        <p>No history yet</p>
      ) : (
        <ul>
          {history.map((item, idx) => (
            <li key={idx}>
              <span className="expression">{item.expression}</span> ={" "}
              <span className="result">{item.result}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default History;
