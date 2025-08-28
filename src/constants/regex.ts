export const REGEX = {
  digitToken: /^\d$/,
  operatorEnd: /[+\-×÷^]$/,
  trigOrLogEnd: /(sin\(|cos\(|tan\(|log\(|ln\(|√\()$/,
  arcTrigEnd: /(arcsin\(|arccos\(|arctan\()$/,
  powerNumber: /\^\d+$/,
  powerPlaceholder: /\^▢$/,
  rootPlaceholderNum: /▢√\d+$/,
  rootPlaceholderGroup: /▢√\(\d+\)$/,
  lastBracket: /[(]$/,

  incompleteFunc: /(log|ln|sin|cos|tan|√)\(▢$/,


  caretPlaceholder: /\^▢/g,
  caret: /\^/g,
  ans: /Ans/g,
  rand: /Rand/g,
  divide: /÷/g,
  multiply: /×/g,
  minus: /−/g,
  pi: /π/g,
  euler: /e(?![a-zA-Z])/g,

  funcAfterNumber: /(\d+|Ans|\)|π|!)(?=\s*(log|ln|sin|cos|tan|√))/g,
  multiplyBeforeParen: /(\d)(?=\()/g,
  multiplyBeforeFunc: /(\d)(?=[a-zA-Zπ])/g,
  multiplyAfterParenDigit: /(\))(?=\d)/g,
  multiplyAfterParenFunc: /(\))(?=[a-zA-Zπ])/g,

  log: /log/g,
  ln: /ln/g,
  exp: /e\^/g,
  tenPow: /10\^/g,
  arcsin: /arcsin/g,
  arccos: /arccos/g,
  arctan: /arctan/g,

  sin: /(?<![a-zA-Z])sin\(/g,
  cos: /(?<![a-zA-Z])cos\(/g,
  tan: /(?<![a-zA-Z])tan\(/g,

  factorialExpr: /([0-9]+|π|e|\([^()]*\))!/g,
  factorialTest: /([0-9]+|π|e|\([^()]*\))!/,
  factorialInvalid: /\($|(sin|cos|tan|log|ln|√)\($/,
  afterAnsParenPiFactorial: /(Ans|\)|π|!)$/,
  afterDigitParenPiFactorial: /[\d\)π!]$/,
  startsWithFuncOrRoot: /^[a-zA-Z√]/,
  powerReplace: /\^\d+$/,

  trailingNumber: /(\d+(\.\d+)?)$/,

  funcInSup:
    /^(sin(?:⁻¹|\^-1)?|cos(?:⁻¹|\^-1)?|tan(?:⁻¹|\^-1)?|asin|acos|atan|log|ln|√)\(/,
};
