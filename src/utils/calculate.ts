import { factorial, replaceNestedSqrt, getShadowBrackets } from "./helper";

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
      .replace(/π/g, `${Math.PI}`)
      .replace(/e(?![a-zA-Z])/g, `${Math.E}`);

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
      .replace(/log/g, "Math.log10")
      .replace(/ln/g, "Math.log")
      .replace(/e\^/g, "Math.exp")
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

    const sin = isRadian ? Math.sin : (x: number) => Math.sin(degToRad(x));
    const cos = isRadian ? Math.cos : (x: number) => Math.cos(degToRad(x));
    const tan = isRadian ? Math.tan : (x: number) => Math.tan(degToRad(x));

    const asin = isRadian
      ? Math.asin
      : (x: number) => (Math.asin(x) * 180) / Math.PI;
    const acos = isRadian
      ? Math.acos
      : (x: number) => (Math.acos(x) * 180) / Math.PI;
    const atan = isRadian
      ? Math.atan
      : (x: number) => (Math.atan(x) * 180) / Math.PI;

    const func = new Function(
      "sin",
      "cos",
      "tan",
      "asin",
      "acos",
      "atan",
      "factorial",
      `return ${replaced}`
    );

    const result = func(sin, cos, tan, asin, acos, atan, factorial);
    return result.toString();
  } catch {
    return "Error";
  }
};
