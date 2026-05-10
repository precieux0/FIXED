import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { AppShell } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { buildTruthTable } from "@/lib/logic-eval";

export const Route = createFileRoute("/truth-table")({
  component: TruthTablePage,
  head: () => ({
    meta: [
      { title: "Table de vérité — Solvelt Logic" },
      { name: "description", content: "Générer la table de vérité d'une expression booléenne." },
    ],
  }),
});

const EXAMPLES = ["A AND B", "A OR (NOT B)", "(A XOR B) -> C", "A <-> B"];

function TruthTablePage() {
  const [expr, setExpr] = useState("A AND B");

  const result = useMemo(() => {
    try {
      return { ok: true as const, table: buildTruthTable(expr) };
    } catch (e) {
      return { ok: false as const, error: e instanceof Error ? e.message : "Erreur" };
    }
  }, [expr]);

  return (
    <AppShell>
      <div className="mx-auto max-w-3xl space-y-4 px-4 py-6">
        <header>
          <h1 className="text-2xl font-bold tracking-tight">Table de vérité</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Opérateurs : <code>AND</code>, <code>OR</code>, <code>NOT</code>, <code>XOR</code>,{" "}
            <code>-&gt;</code>, <code>&lt;-&gt;</code>. Variables : lettres (A, B, x…).
          </p>
        </header>

        <Card className="p-4">
          <Label htmlFor="expr">Expression</Label>
          <Input
            id="expr"
            value={expr}
            onChange={(e) => setExpr(e.target.value)}
            placeholder="ex. A AND (B OR NOT C)"
            className="mt-2 font-mono"
            autoComplete="off"
            spellCheck={false}
          />
          <div className="mt-3 flex flex-wrap gap-2">
            {EXAMPLES.map((ex) => (
              <Button
                key={ex}
                size="sm"
                variant="outline"
                onClick={() => setExpr(ex)}
                className="font-mono text-xs"
              >
                {ex}
              </Button>
            ))}
          </div>
        </Card>

        {!result.ok ? (
          <Card className="border-destructive/40 p-4 text-sm text-destructive">
            {result.error}
          </Card>
        ) : result.table.variables.length === 0 ? (
          <Card className="p-4 text-sm">
            Résultat constant :{" "}
            <span className="font-semibold">
              {result.table.rows[0]?.output ? "VRAI (1)" : "FAUX (0)"}
            </span>
          </Card>
        ) : (
          <Card className="overflow-x-auto p-0">
            <table className="w-full text-sm">
              <thead className="bg-muted/60">
                <tr>
                  {result.table.variables.map((v) => (
                    <th key={v} className="px-3 py-2 text-left font-mono">
                      {v}
                    </th>
                  ))}
                  <th className="px-3 py-2 text-left font-mono text-primary">résultat</th>
                </tr>
              </thead>
              <tbody>
                {result.table.rows.map((row, i) => (
                  <tr key={i} className="border-t border-border">
                    {row.inputs.map((b, k) => (
                      <td key={k} className="px-3 py-1.5 font-mono">
                        {b ? 1 : 0}
                      </td>
                    ))}
                    <td className="px-3 py-1.5 font-mono font-semibold text-primary">
                      {row.output ? 1 : 0}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        )}
      </div>
    </AppShell>
  );
}
