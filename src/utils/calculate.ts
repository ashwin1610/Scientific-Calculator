import { factorial, replaceNestedSqrt, getShadowBrackets } from "./helper";
import { FUNCTIONS } from "../constants/functions";

export const evaluateExpression = (
  expression: string,
  isRadian: boolean = true,
  ans: string = "0"
): string => {
  try {
    let expr = expression.replace(/\^▢/g, "");

    expr = expr.replace(/\^/g, "**");

    expr = expr
      .replace(/Ans/g, `(${ans})`)
      .replace(/Rand/g, `${Math.floor(Math.random() * 100)}`)
      .replace(/÷/g, "/")
      .replace(/×/g, "*")
      .replace(/−/g, "-")
      .replace(/π/g, `${FUNCTIONS.PI}`)
      .replace(/e(?![a-zA-Z])/g, `${FUNCTIONS.E}`);

    expr = expr + getShadowBrackets(expr);

    expr = expr.replace(
      /(\d+|Ans|\)|π|!)(?=\s*(log|ln|sin|cos|tan|√))/g,
      "$1*"
    );

    expr = expr
      .replace(/(\d)(?=\()/g, "$1*")
      .replace(/(\d)(?=[a-zA-Zπ])/g, "$1*")
      .replace(/(\))(?=\d)/g, "$1*")
      .replace(/(\))(?=[a-zA-Zπ])/g, "$1*");

    expr = replaceNestedSqrt(expr);

    let replaced = expr
      .replace(/log/g, "FUNCTIONS.LOG10")
      .replace(/ln/g, "FUNCTIONS.LN")
      .replace(/e\^/g, "FUNCTIONS.EXP")
      .replace(/10\^/g, "10**")
      .replace(/arcsin/g, "asin")
      .replace(/arccos/g, "acos")
      .replace(/arctan/g, "atan")
      .replace(/(?<![a-zA-Z])sin\(/g, "sin(")
      .replace(/(?<![a-zA-Z])cos\(/g, "cos(")
      .replace(/(?<![a-zA-Z])tan\(/g, "tan(");

    while (/([0-9]+|π|e|\([^()]*\))!/.test(replaced)) {
      replaced = replaced.replace(/([0-9]+|π|e|\([^()]*\))!/g, "factorial($1)");
    }

    const degToRad = (deg: number) => deg * (Math.PI / 180);

    const sin = isRadian ? FUNCTIONS.SIN : (x: number) => FUNCTIONS.SIN(degToRad(x));
    const cos = isRadian ? FUNCTIONS.COS : (x: number) => FUNCTIONS.COS(degToRad(x));
    const tan = isRadian ? FUNCTIONS.TAN : (x: number) => FUNCTIONS.TAN(degToRad(x));

    const asin = isRadian
      ? FUNCTIONS.ASIN
      : (x: number) => (FUNCTIONS.ASIN(x) * 180) / Math.PI;
    const acos = isRadian
      ? FUNCTIONS.ACOS
      : (x: number) => (FUNCTIONS.ACOS(x) * 180) / Math.PI;
    const atan = isRadian
      ? FUNCTIONS.ATAN
      : (x: number) => (FUNCTIONS.ATAN(x) * 180) / Math.PI;

    const func = new Function(
      "sin",
      "cos",
      "tan",
      "asin",
      "acos",
      "atan",
      "factorial",
      "FUNCTIONS",
      `return ${replaced}`
    );

    const result = func(sin, cos, tan, asin, acos, atan, factorial, FUNCTIONS);
    return result.toString();
  } catch {
    return "Error";
  }
};
