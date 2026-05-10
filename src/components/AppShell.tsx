import { Link, useLocation } from "@tanstack/react-router";
import { Logo } from "./Logo";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/", label: "Accueil" },
  { to: "/truth-table", label: "Table de vérité" },
  { to: "/calculator", label: "Calculatrice" },
  { to: "/faq", label: "FAQ" },
] as const;

export function AppShell({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <header className="sticky top-0 z-30 border-b border-border bg-background/80 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <Link to="/" className="flex items-center gap-2">
            <Logo size={32} />
            <span className="text-base font-semibold tracking-tight">
              Solvelt <span className="text-primary">Logic</span>
            </span>
          </Link>
          <nav className="hidden gap-1 sm:flex">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className={cn(
                  "rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
                  pathname === n.to
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-accent hover:text-foreground",
                )}
              >
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <nav className="sticky bottom-0 z-30 border-t border-border bg-background/95 backdrop-blur sm:hidden">
        <div className="mx-auto grid max-w-5xl grid-cols-4">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className={cn(
                "py-2 text-center text-xs font-medium",
                pathname === n.to ? "text-primary" : "text-muted-foreground",
              )}
            >
              {n.label}
            </Link>
          ))}
        </div>
      </nav>

      <footer className="hidden border-t border-border py-4 text-center text-xs text-muted-foreground sm:block">
        © {new Date().getFullYear()} Solvelt Logic
      </footer>
    </div>
  );
}
