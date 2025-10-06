// simple util library
function sum(arr) {
  return arr.reduce((a, b) => a + b, 0);
}

module.exports = { sum };

// intentionally bad: evaluates user input (security issue)
function calc(expr) {
  // naive: using eval on untrusted input
  return eval(expr);
}

module.exports = { calc };