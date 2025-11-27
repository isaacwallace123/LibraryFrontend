export function AppFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border/60 bg-background/90">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-5 text-center text-[11px] text-muted-foreground md:flex-row md:text-left">
        <p className="leading-tight">
          © {year} Library Microservice. Built as a portfolio demo.
        </p>
        <p className="leading-tight">
          Backend: Java Microservices · Frontend: React + TypeScript + Vite + Tailwind.
        </p>
      </div>
    </footer>
  );
}
