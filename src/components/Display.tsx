import React from "react";
import { FaHistory } from "react-icons/fa";
import type { DisplayProps } from "../types/DisplayInterface";
import { formatSup, getShadowBrackets } from "../utils/helper";

const Display: React.FC<DisplayProps> = ({
  value,
  onHistoryClick,
  prevValue,
  isHistoryActive,
  lastExpression,
  justEvaluated,
}) => {
  const shadowBrackets = getShadowBrackets(value);
  const formattedValue = formatSup(value || "0");
  const spacedHtml = formattedValue
  .replace(/×/g, " × ")
  .replace(/÷/g, " ÷ ")
  .replace(/\+/g, " + ")
  .replace(/−/g, " − ");

  return (
    <div className="calculator-display">
      <FaHistory
        className={`history-icon ${isHistoryActive ? "active" : ""}`}
        onClick={onHistoryClick}
      />
      <div className="display-content">
        {justEvaluated && lastExpression ? (
          <div className="calculator-prev-value" dangerouslySetInnerHTML={{__html:formatSup(lastExpression) + " ="}}></div>
        ) : (
          prevValue && (
            <div className="calculator-prev-value" dangerouslySetInnerHTML={{__html:"Ans = " + formatSup(prevValue)}}></div>
          )
        )}
        <div
          className="calculator-display-value"
          dangerouslySetInnerHTML={{ __html: spacedHtml }}
        />
        {
          shadowBrackets && (
            <span className="shadow-brackets">{shadowBrackets}</span>
          )
        }
      </div>
    </div>
  );
};

export default Display;
