import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AppShell } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { evalArithmetic } from "@/lib/logic-eval";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/calculator")({
  component: CalcPage,
  head: () => ({
    meta: [
      { title: "Calculatrice — Solvelt Logic" },
      { name: "description", content: "Calculatrice rapide et sûre." },
    ],
  }),
});

const KEYS: Array<{ label: string; v?: string; kind?: "op" | "fn" | "eq" }> = [
  { label: "C", kind: "fn" },
  { label: "(", v: "(" },
  { label: ")", v: ")" },
  { label: "÷", v: "/", kind: "op" },
  { label: "7", v: "7" },
  { label: "8", v: "8" },
  { label: "9", v: "9" },
  { label: "×", v: "*", kind: "op" },
  { label: "4", v: "4" },
  { label: "5", v: "5" },
  { label: "6", v: "6" },
  { label: "−", v: "-", kind: "op" },
  { label: "1", v: "1" },
  { label: "2", v: "2" },
  { label: "3", v: "3" },
  { label: "+", v: "+", kind: "op" },
  { label: "0", v: "0" },
  { label: ".", v: "." },
  { label: "^", v: "**", kind: "op" },
  { label: "=", kind: "eq" },
];

function CalcPage() {
  const [expr, setExpr] = useState("");
  const [result, setResult] = useState<string | null>(null);

  const press = (k: (typeof KEYS)[number]) => {
    if (k.kind === "fn") {
      setExpr("");
      setResult(null);
      return;
    }
    if (k.kind === "eq") {
      try {
        setResult(String(evalArithmetic(expr)));
      } catch (e) {
        setResult(e instanceof Error ? e.message : "Erreur");
      }
      return;
    }
    setExpr((prev) => prev + (k.v ?? k.label));
  };

  return (
    <AppShell>
      <div className="mx-auto max-w-md px-4 py-6">
        <h1 className="mb-4 text-2xl font-bold tracking-tight">Calculatrice</h1>

        <Card className="mb-4 p-4">
          <div className="min-h-6 break-all text-right font-mono text-sm text-muted-foreground">
            {expr || "0"}
          </div>
          <div className="mt-1 break-all text-right font-mono text-3xl font-semibold">
            {result ?? "—"}
          </div>
        </Card>

        <div className="grid grid-cols-4 gap-2">
          {KEYS.map((k) => (
            <Button
              key={k.label}
              onClick={() => press(k)}
              variant={k.kind === "op" ? "secondary" : k.kind === "eq" ? "default" : "outline"}
              className={cn(
                "h-14 text-lg",
                k.kind === "eq" && "col-span-1",
                k.kind === "fn" && "text-destructive",
              )}
              style={k.kind === "eq" ? { background: "var(--gradient-primary)" } : undefined}
            >
              {k.label}
            </Button>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
