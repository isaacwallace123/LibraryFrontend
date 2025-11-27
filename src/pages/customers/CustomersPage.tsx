import { useEffect, useState } from "react";
import { BookOpen, Clock, Users } from "lucide-react";
import { Badge } from "@shared/ui/Badge";
import { Button } from "@shared/ui/Button";
import { getCustomers } from "@features/customers/api";
import type { Customer } from "@features/customers/types/customer";

import { getLoans } from "@features/loans/api";
import type { Loan } from "@features/loans/types/loan";

export function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const data = await getCustomers();
        setCustomers(data);
      } catch (err) {
        console.error("Failed to load customers", err);
        setError("Failed to load customers. Please try again later.");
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
              <Users className="h-3.5 w-3.5" />
              CUSTOMERS
            </Badge>
            <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">Library members</h1>
            <p className="text-muted-foreground max-w-xl text-sm">
              All accounts registered in the library system. Backed by the <code>/v1/accounts</code>{" "}
              endpoint on the gateway.
            </p>
          </div>

          <div className="flex gap-3">
            <Button variant="outline" className="rounded-full">
              Export list
            </Button>
            <Button className="bg-primary text-primary-foreground rounded-full">
              + Add customer
            </Button>
          </div>
        </header>

        <main className="space-y-4">
          {loading && (
            <div className="glass-panel text-muted-foreground rounded-2xl border p-6 text-sm">
              Loading customers…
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
                  Showing <strong>{customers.length}</strong> member
                  {customers.length === 1 ? "" : "s"}
                </span>
              </div>
              <div className="max-h-[540px] overflow-auto">
                <table className="min-w-full border-separate border-spacing-0 text-sm">
                  <thead className="bg-card/95 sticky top-0 backdrop-blur">
                    <tr>
                      <Th>Name</Th>
                      <Th>Email</Th>
                      <Th>Phone</Th>
                      <Th className="text-right">Actions</Th>
                    </tr>
                  </thead>
                  <tbody>
                    {customers.map((c) => (
                      <tr key={c.accountId} className="border-border/60 hover:bg-muted/40 border-t">
                        <Td>
                          {c.firstname} {c.lastname}
                        </Td>
                        <Td className="text-xs">{c.email}</Td>
                        <Td className="text-xs">{c.phoneNumber}</Td>
                        <Td className="text-right">
                          <Button
                            size="sm"
                            variant="outline"
                            className="h-7 rounded-full px-3 text-xs"
                            onClick={() => setSelectedCustomer(c)}
                          >
                            View
                          </Button>
                        </Td>
                      </tr>
                    ))}

                    {customers.length === 0 && (
                      <tr>
                        <td colSpan={4} className="text-muted-foreground p-6 text-center text-xs">
                          No customers found.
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

      {/* Modal */}
      {selectedCustomer && (
        <CustomerLoansModal customer={selectedCustomer} onClose={() => setSelectedCustomer(null)} />
      )}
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

function CustomerLoansModal({ customer, onClose }: { customer: Customer; onClose: () => void }) {
  const [loans, setLoans] = useState<Loan[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getLoans(customer.accountId);
        setLoans(data);
      } catch (err) {
        console.error("Failed to load loans", err);
        setError("Failed to load loans for this customer.");
      } finally {
        setLoading(false);
      }
    })();
  }, [customer.accountId]);

  return (
    <div className="bg-background/60 fixed inset-0 z-50 flex items-center justify-center backdrop-blur-md">
      <button
        className="absolute inset-0 h-full w-full cursor-default"
        onClick={onClose}
        aria-label="Close loans dialog"
      />

      <div className="border-border/70 bg-card/95 relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border shadow-xl shadow-black/40">
        {/* Header */}
        <div className="border-border/60 from-primary/10 via-background to-background border-b bg-linear-to-r px-5 py-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-primary text-[11px] font-semibold tracking-[0.16em] uppercase">
                LOANS OVERVIEW
              </p>
              <h2 className="text-base font-semibold">
                {customer.firstname} {customer.lastname}
              </h2>
              <p className="text-muted-foreground text-[11px]">
                {customer.email} · {customer.phoneNumber}
              </p>
            </div>

            <Button
              size="sm"
              variant="outline"
              className="h-8 rounded-full px-3 text-[11px]"
              onClick={onClose}
            >
              Close
            </Button>
          </div>
        </div>

        <div className="space-y-3 px-5 py-4 text-sm">
          {loading && (
            <div className="text-muted-foreground flex items-center gap-2 text-xs">
              <Clock className="h-3.5 w-3.5 animate-spin" />
              Loading loans…
            </div>
          )}

          {error && !loading && (
            <div className="border-destructive/40 bg-destructive/5 text-destructive rounded-xl border px-3 py-2 text-xs">
              {error}
            </div>
          )}

          {!loading && !error && (
            <>
              <div className="text-muted-foreground flex items-center justify-between text-xs">
                <span>
                  {loans.length === 0 ? "No active loans" : `${loans.length} loan(s) found`}
                </span>
              </div>

              {loans.length > 0 && (
                <div className="max-h-72 space-y-2 overflow-auto pr-1">
                  {loans.map((loan) => (
                    <div
                      key={loan.loanId}
                      className="border-border/60 bg-muted/40 flex items-start justify-between gap-3 rounded-xl border px-3 py-2.5"
                    >
                      <div className="flex items-start gap-2">
                        <div className="bg-primary/10 mt-0.5 rounded-full p-1">
                          <BookOpen className="text-primary h-3.5 w-3.5" />
                        </div>
                        <div>
                          <p className="text-xs font-medium">{loan.title ?? "Unknown book"}</p>
                          <p className="text-muted-foreground text-[11px]">
                            Borrowed:{" "}
                            <span className="font-medium">{formatDate(loan.loanDate)}</span> · Due:{" "}
                            <span className="font-medium">{formatDate(loan.dueDate)}</span>
                          </p>
                        </div>
                      </div>

                      <Badge
                        className="mt-0.5 text-[10px]"
                        variant={
                          loan.loanStatus === "OVERDUE"
                            ? "destructive"
                            : loan.loanStatus === "RETURNED"
                              ? "outline"
                              : "default"
                        }
                      >
                        {loan.loanStatus?.toString().toLowerCase() ?? "active"}
                      </Badge>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function formatDate(value?: string | Date | null): string {
  if (!value) return "—";
  const d = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "2-digit"
  });
}
