import React, { useState } from "react";
import Button from "./Button";
import Display from "./Display";
import { BUTTONS } from "../constants/button";
import { evaluateExpression } from "../utils/calculate";
import { getShadowBrackets, formatSup } from "../utils/helper";
import { REGEX } from "../constants/regex";

const Calculator: React.FC = () => {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<
    { expression: string; result: string }[]
  >([]);
  const [showHistory, setShowHistory] = useState(false);
  const [isRadian, setIsRadian] = useState(true);
  const [isInverse, setIsInverse] = useState(false);
  const [justEvaluated, setJustEvaluated] = useState(false);
  const [lastExpression, setLastExpression] = useState<string>("");

  const lastAns = history[0]?.result || "0";

  const handleButtonClick = (btn: string) => {
    const isDigitToken = REGEX.digitToken.test(btn) || btn === ".";
    const isOperatorOrFunc =
      !isDigitToken &&
      btn !== "(" &&
      btn !== ")" &&
      btn !== "Ans" &&
      btn !== "Rand";

    if (btn === "AC") {
      setInput("");
      setHistory([]);
      setJustEvaluated(false);
      setIsInverse(false);
      return;
    }

    if (btn === "EXP") {
      setInput((prev) => {
        if (prev === "" || REGEX.operatorEnd.test(prev)) {
          return prev + "1E";
        }
        return prev + "E";
      });
      setJustEvaluated(false);
      return;
    }

    if (btn === "xʸ" && !isInverse) {
      setInput((prev) => {
        if (REGEX.trigOrLogEnd.test(prev) ||
          REGEX.arcTrigEnd.test(prev)
        ) {
          return prev;
        }
        if (prev === "") {
          return "0^▢";
        }
        return prev + "^▢";
      });
      setJustEvaluated(false);
      setIsInverse(false);
      return;
    }

    if (btn === "Ans") {
      setInput((prev) => {
        if (justEvaluated || prev === "") {
          return "Ans";
        }
        return prev + "Ans";
      });
      setJustEvaluated(false);
      setIsInverse(false);
      return;
    }

    if (btn === "x!") {
      if (REGEX.factorialInvalid.test(input)) {
        return;
      }
      setInput((prev) => {
        let base = prev;

        if (base === "") {
          return "0!";
        }
        return base + "!";
      });
      setJustEvaluated(false);
      setIsInverse(false);
      return;
    }

    if (btn === "√" && isInverse) {
      setInput((prev) => {
        if (prev === "") {
          return "0^2";
        }

        if (justEvaluated) {
          return prev + "^2";
        }

        return prev + "^2";
      });
      setJustEvaluated(false);
      setIsInverse(false);
      return;
    }

    if (btn === "CE") {
      if (justEvaluated) {
        setInput("");
        setJustEvaluated(false);
      } else {
        setInput((prev) => {
          if (prev.endsWith("^▢")) {
            return prev.slice(0, -2);
          }
          if (REGEX.powerNumber.test(prev)) {
            return prev.replace(REGEX.powerReplace, "^▢");
          }

          const functions = ["sin(", "cos(", "tan(", "log(", "ln(", "√("];
          for (const fn of functions) {
            if (prev.endsWith(fn)) {
              return prev.slice(0, -fn.length);
            }
          }
          return prev.slice(0, -1);
        });
      }
      setIsInverse(false);
      return;
    }

    if (btn === "=") {
      try {
        const exprForEval = input + getShadowBrackets(input);

        if (REGEX.lastBracket.test(exprForEval) || REGEX.operatorEnd.test(exprForEval)) {
          throw new Error("Incomplete expression");
        }

        const evaluated = evaluateExpression(exprForEval, isRadian, lastAns);

        if (isNaN(Number(evaluated))) {
          throw new Error("Invalid result");
        }

        setHistory((prevHistory) => [
          ...prevHistory,
          {
            expression: input,
            result: evaluated.toString(),
          },
        ]);

        setLastExpression(exprForEval);
        setInput(evaluated.toString());
      } catch (err) {
        setInput("Error");
        setHistory((prevHistory) => [
          ...prevHistory,
          { expression: input, result: "Error" },
        ]);
        setLastExpression(input);
      }
      setJustEvaluated(true);
      return;
    }

    if (btn === "Inv") {
      setIsInverse((prev) => !prev);
      setJustEvaluated(false);
      return;
    }

    if (btn === "Rand") {
      setInput((prev) => {
        const randomVal = Math.floor(Math.random() * 100);

        if (prev === "" || justEvaluated) {
          return randomVal.toString();
        }

        return `${prev}×${randomVal}`;
      });

      setJustEvaluated(true);
      setIsInverse(false);
      return;
    }

    let actualLabel = btn;
    if (isInverse) {
      if (btn === "sin") actualLabel = "arcsin(";
      if (btn === "cos") actualLabel = "arccos(";
      if (btn === "tan") actualLabel = "arctan(";
      if (btn === "ln") actualLabel = "e^▢";
      if (btn === "log") actualLabel = "10^▢";
      if (btn === "√") actualLabel = "^2";
      if (btn === "xʸ") actualLabel = "ʸ√x";
    } else {
      if (btn === "sin") actualLabel = "sin(";
      if (btn === "cos") actualLabel = "cos(";
      if (btn === "tan") actualLabel = "tan(";
      if (btn === "ln") actualLabel = "ln(";
      if (btn === "log") actualLabel = "log(";
      if (btn === "√") actualLabel = "√(";
      if (btn === "xʸ") actualLabel = "^▢";
      if (btn === "x!") actualLabel = "!";
    }

    if (btn === "xʸ" && isInverse) {
      setInput((prev) => {
        const match = prev.match(REGEX.trailingNumber);
        if (match) {
          const number = match[0];
          return prev.slice(0, -number.length) + "▢√" + number;
        }
        return prev + "▢√";
      });
      setJustEvaluated(false);
      setIsInverse(false);
      return;
    }

    setInput((prev) => {
      if (isDigitToken) {
        if (prev === "" && btn !== ".") {
          return btn;
        }
        if (justEvaluated) {
          return btn;
        }
      }

      if (isOperatorOrFunc) {
        
        if (REGEX.incompleteFunc.test(prev)) {
          return prev;
        }
      }

      if (REGEX.powerPlaceholder.test(prev) && isDigitToken) {
        return prev.replace(/\^▢$/, `^${btn}`);
      }
      if (REGEX.powerNumber.test(prev) && isDigitToken) {
        return prev + btn;
      }
      if (REGEX.powerPlaceholder.test(prev) && isOperatorOrFunc) {
        return prev.slice(0, -2) + actualLabel;
      }
      if (REGEX.rootPlaceholderNum.test(prev) && isDigitToken) {
        return prev.replace("▢", btn);
      }
      if (REGEX.rootPlaceholderGroup.test(prev) && isDigitToken) {
        return prev.replace("▢", btn);
      }

      if (isDigitToken && REGEX.afterAnsParenPiFactorial.test(prev)) {
        return prev + "×" + btn;
      }

      if (
        !isDigitToken &&
        REGEX.afterDigitParenPiFactorial.test(prev) &&
        REGEX.startsWithFuncOrRoot.test(actualLabel)
      ) {
        return prev + actualLabel;
      }

      return prev + actualLabel;
    });

    setJustEvaluated(false);
    setIsInverse(false);
  };

  const getButtonLabel = (label: string) => {
    if (label === "CE" && (input === "" || justEvaluated)) return "AC";
    if (label === "Ans" && isInverse) return "Rand";

    if (!isInverse) return label;
    switch (label) {
      case "sin":
        return "sin⁻¹";
      case "cos":
        return "cos⁻¹";
      case "tan":
        return "tan⁻¹";
      case "ln":
        return "eˣ";
      case "log":
        return "10ˣ";
      case "√":
        return "x²";
      case "xʸ":
        return "ʸ√x";
      default:
        return label;
    }
  };

  const getButtonClass = (label: string): "numeric" | "operator" | "equal" => {
    if (REGEX.digitToken.test(label)) return "numeric";
    if (label === "=") return "equal";
    return "operator";
  };

  return (
    <div className="calculator-wrapper">
      <div className="calculator-container">
        <Display
          value={input + getShadowBrackets(input)}
          onHistoryClick={() => setShowHistory((prev) => !prev)}
          prevValue={lastAns}
          isHistoryActive={showHistory}
          lastExpression={lastExpression}
          justEvaluated={justEvaluated}
        />
        <div className="calculator-grid">
          {BUTTONS.flat().map((btn, idx) => {
            if (btn === "Rad") {
              return (
                <div
                  key="rad-deg"
                  className="calculator-btn rad-deg-toggle"
                  onClick={() => setIsRadian((prev) => !prev)}
                  style={{ gridColumn: "span 2" }}
                >
                  <span className={isRadian ? "active" : ""}>Rad</span>
                  <span>|</span>
                  <span className={!isRadian ? "active" : ""}>Deg</span>
                </div>
              );
            }
            if (btn === "Deg") return null;

            return (
              <Button
                key={idx}
                label={getButtonLabel(btn)}
                value={isInverse && btn === "Ans" ? "Rand" : btn}
                onClick={handleButtonClick}
                buttonType={getButtonClass(btn)}
                isActive={btn === "Inv" && isInverse}
              />
            );
          })}
        </div>
      </div>

      <div
        className={`calculator-history-overlay ${showHistory ? "open" : ""}`}
      >
        {history.length === 0 ? (
          <p className="calculator-history-empty">
            Your calculations and results appear here so that you can reuse them
          </p>
        ) : (
          <ul className="calculator-history-list">
            {history.map((item, idx) => (
              <li key={idx}>
                <span
                  className="history-expression"
                  onClick={() => setInput(item.expression)}
                  dangerouslySetInnerHTML={{
                    __html: formatSup(item.expression),
                  }}
                ></span>
                <span className="history-equal">=</span>

                <span
                  className={`history-result ${
                    item.result === "NaN" ||
                    item.result === "Error" ||
                    item.result === "Infinity"
                      ? "history-result-invalid"
                      : ""
                  }`}
                  onClick={() => setInput(item.result)}
                >
                  {item.result}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default Calculator;
