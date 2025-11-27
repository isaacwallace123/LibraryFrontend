import { useEffect, useState } from "react";
import { IdCard } from "lucide-react";
import { Badge } from "@shared/ui/Badge";
import { Button } from "@shared/ui/Button";
import { getWorkers } from "@features/workers/api";
import type { Worker } from "@features/workers/types/worker";

export function WorkersPage() {
  const [workers, setWorkers] = useState<Worker[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const data = await getWorkers();
        setWorkers(data);
      } catch (err) {
        console.error("Failed to load workers", err);
        setError("Failed to load workers. Please try again later.");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <div className="bg-background text-foreground min-h-screen">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10">
        <header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="space-y-2">
            <Badge className="bg-secondary/80 text-secondary-foreground inline-flex items-center gap-2">
              <IdCard className="h-3.5 w-3.5" />
              WORKERS
            </Badge>
            <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">Library staff</h1>
            <p className="text-muted-foreground max-w-xl text-sm">
              Workers served by the staff microservice. Helpful to show how multiple bounded
              contexts surface in the UI.
            </p>
          </div>

          <div className="flex gap-3">
            <Button variant="outline" className="rounded-full">
              Export list
            </Button>
            <Button className="bg-primary text-primary-foreground rounded-full">
              + Add worker
            </Button>
          </div>
        </header>

        <main className="space-y-4">
          {loading && (
            <div className="glass-panel text-muted-foreground rounded-2xl border p-6 text-sm">
              Loading workers…
            </div>
          )}

          {error && !loading && (
            <div className="glass-panel border-destructive/40 bg-destructive/5 text-destructive rounded-2xl border p-4 text-sm">
              {error}
            </div>
          )}

          {!loading && !error && (
            <div className="glass-panel bg-card/80 overflow-hidden rounded-2xl border shadow-sm">
              <div className="text-muted-foreground flex items-center justify-between border-b px-4 py-3 text-xs">
                <span>
                  Showing <strong>{workers.length}</strong> worker
                  {workers.length === 1 ? "" : "s"}
                </span>
              </div>
              <div className="max-h-[540px] overflow-auto">
                <table className="min-w-full border-separate border-spacing-0 text-sm">
                  <thead className="bg-card/95 sticky top-0 backdrop-blur">
                    <tr>
                      <Th>Name</Th>
                      <Th>Email</Th>
                      <Th className="text-right">Actions</Th>
                    </tr>
                  </thead>
                  <tbody>
                    {workers.map((w) => (
                      <tr
                        key={w.librarianId}
                        className="border-border/60 hover:bg-muted/40 border-t"
                      >
                        <Td>
                          {w.firstname} {w.lastname}
                        </Td>
                        <Td className="text-xs">{w.email}</Td>
                        <Td className="text-right">
                          <Button
                            size="sm"
                            variant="outline"
                            className="h-7 rounded-full px-3 text-xs"
                          >
                            View
                          </Button>
                        </Td>
                      </tr>
                    ))}

                    {workers.length === 0 && (
                      <tr>
                        <td colSpan={4} className="text-muted-foreground p-6 text-center text-xs">
                          No workers found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

function Th({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <th
      className={
        "border-border/60 text-muted-foreground border-b px-4 py-2 text-left text-[11px] font-semibold tracking-[0.14em] uppercase " +
        className
      }
    >
      {children}
    </th>
  );
}

function Td({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <td className={"px-4 py-2 align-middle text-sm " + className}>{children}</td>;
}
