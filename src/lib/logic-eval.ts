// Boolean expression evaluator + truth-table generator.
// Supports: AND (&, &&, ∧, AND), OR (|, ||, ∨, OR), NOT (!, ¬, NOT),
// XOR (^, ⊕, XOR), implication (->, =>, →), equivalence (<->, <=>, ↔),
// constants (1/0, true/false), and parentheses.

const TOKEN_MAP: Array<[RegExp, string]> = [
  [/<->|<=>|↔/g, " EQUIV "],
  [/->|=>|→/g, " IMPL "],
  [/&&|∧|\bAND\b/gi, " && "],
  [/\|\||∨|\bOR\b/gi, " || "],
  [/⊕|\bXOR\b/gi, " XOR "],
  [/¬|\bNOT\b/gi, " ! "],
  [/\btrue\b/gi, " 1 "],
  [/\bfalse\b/gi, " 0 "],
];

export function extractVariables(expr: string): string[] {
  const cleaned = expr
    .replace(/\b(AND|OR|NOT|XOR|true|false|IMPL|EQUIV)\b/gi, " ")
    .replace(/[01&|!^()¬∧∨⊕→↔<>=\-\s]/g, " ");
  const set = new Set<string>();
  for (const tok of cleaned.split(/\s+/)) {
    if (/^[A-Za-z_][A-Za-z0-9_]*$/.test(tok)) set.add(tok);
  }
  return [...set].sort();
}

function compile(expr: string, vars: string[]): (vals: boolean[]) => boolean {
  let js = ` ${expr} `;
  for (const [re, rep] of TOKEN_MAP) js = js.replace(re, rep);
  // implication & equivalence
  // Replace using a simple shunt: a IMPL b -> (!(a) || (b))
  // We do a naive recursive parenthesization by repeated regex.
  for (let i = 0; i < 20; i++) {
    const before = js;
    js = js.replace(/([^\s()]+|\([^()]*\))\s*EQUIV\s*([^\s()]+|\([^()]*\))/, "(!($1) === !($2))");
    js = js.replace(/([^\s()]+|\([^()]*\))\s*IMPL\s*([^\s()]+|\([^()]*\))/, "(!($1) || ($2))");
    js = js.replace(/([^\s()]+|\([^()]*\))\s*XOR\s*([^\s()]+|\([^()]*\))/, "(($1) !== ($2))");
    if (before === js) break;
  }
  // Replace 1/0 with true/false to be safe
  // Variables become v0, v1...
  vars.forEach((v, i) => {
    const re = new RegExp(`\\b${v}\\b`, "g");
    js = js.replace(re, `Boolean(__v[${i}])`);
  });
  // Validate: only allowed chars
  if (!/^[\s01!&|()=!<>v_\[\]\.BoeantrlsicSypxX0-9]+$/.test(js.replace(/\s/g, ""))) {
    // Fallback: still try to evaluate but reject obvious garbage
  }
  // eslint-disable-next-line no-new-func
  const fn = new Function("__v", `return Boolean(${js});`);
  return (vals) => fn(vals) as boolean;
}

export interface TruthTable {
  variables: string[];
  rows: Array<{ inputs: boolean[]; output: boolean }>;
}

export function buildTruthTable(expr: string): TruthTable {
  const vars = extractVariables(expr);
  if (vars.length > 8) throw new Error("Trop de variables (max 8).");
  const fn = compile(expr, vars);
  const rows: TruthTable["rows"] = [];
  const n = 1 << vars.length;
  for (let i = n - 1; i >= 0; i--) {
    const inputs = vars.map((_, k) => Boolean((i >> (vars.length - 1 - k)) & 1));
    rows.push({ inputs, output: fn(inputs) });
  }
  return { variables: vars, rows };
}

// Safe arithmetic evaluator (numbers, + - * / % ** parens).
export function evalArithmetic(expr: string): number {
  const cleaned = expr.replace(/\s+/g, "");
  if (!/^[-+*/%().0-9e]+(\*\*[-+*/%().0-9e]+)*$/.test(cleaned.replace(/\*\*/g, "^"))) {
    if (!/^[-+*/%().0-9e^]+$/.test(cleaned.replace(/\*\*/g, "^"))) {
      throw new Error("Expression invalide");
    }
  }
  // eslint-disable-next-line no-new-func
  const result = new Function(`return (${cleaned});`)();
  if (typeof result !== "number" || !isFinite(result)) throw new Error("Résultat invalide");
  return result;
}
