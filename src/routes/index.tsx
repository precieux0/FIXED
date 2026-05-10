import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Calculator, Table2, HelpCircle, Sparkles } from "lucide-react";

export const Route = createFileRoute("/")({
  component: Home,
  head: () => ({
    meta: [
      { title: "Solvelt Logic — Logique booléenne & calcul" },
      {
        name: "description",
        content:
          "Solvelt Logic : générez des tables de vérité, évaluez des expressions booléennes et calculez en quelques tapes.",
      },
    ],
  }),
});

function Home() {
  return (
    <AppShell>
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 -z-10 opacity-30"
          style={{ background: "var(--gradient-primary)" }}
          aria-hidden
        />
        <div className="mx-auto max-w-5xl px-4 py-12 text-center sm:py-20">
          <div className="mx-auto mb-6 flex justify-center">
            <Logo size={88} />
          </div>
          <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
            Solvelt <span className="text-primary">Logic</span>
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm text-muted-foreground sm:text-base">
            La boîte à outils minimaliste pour la logique booléenne, les tables de vérité et le
            calcul rapide. Conçue mobile-first.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg" style={{ background: "var(--gradient-primary)" }}>
              <Link to="/truth-table">
                <Sparkles className="mr-2 h-4 w-4" />
                Démarrer
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/faq">En savoir plus</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl gap-4 px-4 pb-12 sm:grid-cols-3">
        <FeatureCard
          to="/truth-table"
          icon={<Table2 className="h-5 w-5" />}
          title="Table de vérité"
          desc="AND / OR / NOT / XOR / →. Saisissez une expression, obtenez la table."
        />
        <FeatureCard
          to="/calculator"
          icon={<Calculator className="h-5 w-5" />}
          title="Calculatrice"
          desc="Évaluation arithmétique sûre, opérateurs standards et puissances."
        />
        <FeatureCard
          to="/faq"
          icon={<HelpCircle className="h-5 w-5" />}
          title="FAQ"
          desc="Comment ça marche, syntaxe, limites, et crédits."
        />
      </section>
    </AppShell>
  );
}

function FeatureCard({
  to,
  icon,
  title,
  desc,
}: {
  to: "/truth-table" | "/calculator" | "/faq";
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <Link to={to}>
      <Card className="h-full p-5 transition-shadow hover:shadow-[var(--shadow-elegant)]">
        <div className="mb-3 inline-flex rounded-md bg-primary/10 p-2 text-primary">{icon}</div>
        <h3 className="text-base font-semibold">{title}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
      </Card>
    </Link>
  );
}
