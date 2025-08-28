export const escapeHtml = (str: string) =>
  str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

type Node =
  | { type: "text"; value: string }
  | { type: "placeholder" }
  | { type: "group"; children: Node[]; closed: boolean }
  | { type: "func"; name: string; args: Node[]; closed: boolean }
  | { type: "power"; base: Node; exp: Node };

export const formatSup = (input: string): string => {
  let s = input;
  s = s.replace(/10\^▢/g, "10ˣ"); 
  s = s.replace(/e\^▢/g, "eˣ");
  let i = 0;
  const L = s.length;

  const parsePrimary = (): Node => {
    if (i >= L) return { type: "text", value: "" };

    const rest = s.slice(i);
    const funcRegex =
      /^(sin(?:⁻¹|\^-1)?|cos(?:⁻¹|\^-1)?|tan(?:⁻¹|\^-1)?|asin|acos|atan|log|ln|√)\(/;
    const funcMatch = rest.match(funcRegex);

    if (funcMatch) {
      const funcName = funcMatch[1];
      i += funcName.length + 1;

      const args: Node[] = [];
      while (i < L && s[i] !== ")") {
        args.push(parsePower());
      }

      let closed = false;
      if (s[i] === ")") {
        i++;
        closed = true;
      }

      return { type: "func", name: funcName, args, closed };
    }

    if (s[i] === "(") {
      i++;
      const children: Node[] = [];
      while (i < L && s[i] !== ")") {
        children.push(parsePower());
      }

      let closed = false;
      if (s[i] === ")") {
        i++;
        closed = true;
      }

      return { type: "group", children, closed };
    }

    if (s[i] === "▢") {
      i++;
      return { type: "placeholder" };
    }

    const start = i;
    while (i < L && s[i] !== "^" && s[i] !== "(" && s[i] !== ")") {
      i++;
    }

    const raw = s.slice(start, i);
    return { type: "text", value: escapeHtml(raw) };
  };

  const parsePower = (): Node => {
    const left = parsePrimary();
    if (i < L && s[i] === "^") {
      i++;
      const right = parsePower();
      return { type: "power", base: left, exp: right };
    }
    return left;
  };

  const renderNode = (node: Node, depth = 0): string => {
    switch (node.type) {
      case "text":
        return node.value;
      case "placeholder":
        return `<span class="placeholder sup-depth-${depth}">▢</span>`;
      case "group":
        return (
          "(" +
          node.children.map((c) => renderNode(c, depth)).join("") +
          (node.closed ? ")" : "")
        );
      case "func":
        return (
          node.name +
          "(" +
          node.args.map((a) => renderNode(a, depth)).join("") +
          (node.closed ? ")" : "")
        );
      case "power":
        return (
          renderNode(node.base, depth) +
          `<sup class="sup-depth-${depth + 1}">` +
          renderNode(node.exp, depth + 1) +
          "</sup>"
        );
      default:
        return "";
    }
  };

  i = 0;
  const nodes: Node[] = [];
  while (i < L) {
    nodes.push(parsePower());
  }

  return nodes.map((n) => renderNode(n, 0)).join("");
};

export const factorial = (n: number): number => {
  if (n < 0) throw new Error("Factorial is undefined for negative numbers");
  if (n === 0 || n === 1) return 1;

  let result = 1;
  for (let i = 2; i <= n; i++) result *= i;
  return result;
};

export const getShadowBrackets = (expr: string) => {
  const openCount = (expr.match(/\(/g) || []).length;
  const closeCount = (expr.match(/\)/g) || []).length;
  return openCount > closeCount ? ")".repeat(openCount - closeCount) : "";
};

export function replaceNestedSqrt(expr: string): string {
  let result = "";
  let i = 0;

  while (i < expr.length) {
    if (expr[i] === "√" && expr[i + 1] === "(") {
      let start = i + 1;
      let depth = 0;
      let j = start;

      while (j < expr.length) {
        if (expr[j] === "(") depth++;
        else if (expr[j] === ")") {
          depth--;
          if (depth === 0) break;
        }
        j++;
      }

      if (j >= expr.length) {
        result += "√";
        i++;
        continue;
      }

      const inner = expr.slice(start + 1, j);
      const processedInner = replaceNestedSqrt(inner);

      result += `Math.sqrt(${processedInner})`;
      i = j + 1;
    } else {
      result += expr[i];
      i++;
    }
  }

  return result;
}
