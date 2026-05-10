import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const Route = createFileRoute("/faq")({
  component: FaqPage,
  head: () => ({
    meta: [
      { title: "FAQ — Solvelt Logic" },
      { name: "description", content: "Questions fréquentes sur Solvelt Logic." },
    ],
  }),
});

const ITEMS = [
  {
    q: "Quels opérateurs sont supportés pour la table de vérité ?",
    a: "AND (& / && / ∧), OR (| / || / ∨), NOT (! / ¬), XOR (^ / ⊕), implication (-> / =>) et équivalence (<-> / <=>). Les constantes 1/0 et true/false fonctionnent aussi.",
  },
  {
    q: "Combien de variables maximum ?",
    a: "Jusqu'à 8 variables (256 lignes). Au-delà, l'affichage devient peu utile.",
  },
  {
    q: "Mes données sont-elles envoyées sur internet ?",
    a: "Non. Toutes les évaluations se font localement dans votre navigateur.",
  },
  {
    q: "Puis-je installer l'application ?",
    a: "Oui : depuis Chrome / Edge sur Android, choisissez « Ajouter à l'écran d'accueil ». Une version APK est aussi compilable via GitHub Actions.",
  },
  {
    q: "Crédits",
    a: "Cette application a été conçue et réalisée par precieux okitakoy",
  },
];

function FaqPage() {
  return (
    <AppShell>
      <div className="mx-auto max-w-2xl px-4 py-6">
        <h1 className="text-2xl font-bold tracking-tight">FAQ</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Tout ce qu'il faut savoir sur Solvelt Logic.
        </p>
        <Accordion type="single" collapsible className="mt-4">
          {ITEMS.map((it, i) => (
            <AccordionItem key={i} value={`i-${i}`}>
              <AccordionTrigger className="text-left">{it.q}</AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground">{it.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <p className="mt-8 rounded-md border border-border bg-muted/40 px-4 py-3 text-center text-sm">
          Cette application a été conçue et réalisée par{" "}
          <span className="font-semibold text-primary">precieux okitakoy</span>
        </p>
      </div>
    </AppShell>
  );
}
