import {
  BookOpen,
  Github,
  Layers,
  Users,
  Clock,
  Server,
  Route,
  Braces,
  ShieldCheck,
  Boxes
} from "lucide-react";
import { Button } from "@shared/ui/Button";
import { Badge } from "@shared/ui/Badge";
import { FeatureCard } from "@shared/ui/FeatureCard";

// NEW
import { useEffect, useState } from "react";
import { getBooks } from "@features/books/api";
import type { Book } from "@features/books/types/book";

export default function LandingPage() {
  const stackItems = [
    {
      icon: <Server className="text-primary h-3.5 w-3.5" />,
      label: "Java microservices",
      description: "Small focused services for books, workers, customers, and loans."
    },
    {
      icon: <Route className="text-primary h-3.5 w-3.5" />,
      label: "RESTful JSON API layer",
      description: "Predictable resource URLs and HTTP verbs for each service."
    },
    {
      icon: <Braces className="text-primary h-3.5 w-3.5" />,
      label: "TypeScript front-end",
      description: "React + Vite + Tailwind + shadcn/ui for a modern UI stack."
    },
    {
      icon: <Boxes className="text-primary h-3.5 w-3.5" />,
      label: "Feature-based modules",
      description: "Books, Workers, Customers, Loans features mirroring the backend."
    },
    {
      icon: <ShieldCheck className="text-primary h-3.5 w-3.5" />,
      label: "Robust error handling",
      description: "Central ErrorBoundary and hooks for catching and displaying failures."
    },
    {
      icon: <Github className="text-primary h-3.5 w-3.5" />,
      label: "Typed axios client",
      description: "Environment-based base URL, shared interceptors, and typed responses."
    }
  ];

  return (
    <div className="bg-background text-foreground min-h-screen">
      {/* Hero */}
      <section className="bg-library-hero relative w-full border-b">
        <div className="from-background/70 via-background/10 to-background dark:from-background/40 dark:to-background pointer-events-none absolute inset-0 bg-linear-to-b dark:via-transparent" />

        <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-8 px-4 py-20 text-center md:py-24">
          <Badge className="library-pill bg-secondary/80 text-secondary-foreground border-none">
            <BookOpen className="h-3.5 w-3.5" />
            Library Management Microservice · Demo
          </Badge>

          <div className="space-y-4 md:space-y-6">
            <h1 className="text-4xl font-semibold tracking-tight text-balance md:text-5xl lg:text-6xl">
              Manage Your Library with{" "}
              <span className="from-primary bg-linear-to-r to-orange-500 bg-clip-text text-transparent">
                confidence
              </span>
            </h1>

            <p className="text-muted-foreground mx-auto max-w-xl text-sm text-balance md:text-base">
              A modern microservice-powered Library Management System — built to showcase clean
              architecture, API design, and a polished front-end for portfolio use.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button
              asChild
              size="lg"
              className="bg-primary text-primary-foreground shadow-primary/30 rounded-full px-7 py-3 shadow-lg transition hover:scale-[1.02] hover:brightness-110"
            >
              <a href="/books">
                <BookOpen className="mr-2 h-4 w-4" />
                View books
              </a>
            </Button>

            <Button
              asChild
              size="lg"
              variant="outline"
              className="hover:bg-secondary/70 hover:text-foreground rounded-full border px-6 py-3 shadow-sm"
            >
              <a href="https://github.com/isaacwallace123/LibraryFrontend" target="_blank">
                <Github className="mr-2 h-4 w-4" />
                GitHub repo
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* NEW: Featured books strip */}
      <BookShowcaseSection />

      {/* Features */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-10 text-center">
            <Badge variant="secondary" className="px-4 py-1 text-xs tracking-[0.25em]">
              FEATURES
            </Badge>

            <h2 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">
              Everything a modern library backend needs
            </h2>

            <p className="text-muted-foreground mt-2 text-sm md:text-base">
              Each feature is backed by its own microservice, exposing a clean, versioned REST API.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <FeatureCard
              icon={<BookOpen className="text-primary h-5 w-5" />}
              title="Fast book search"
              description="Search and filter books by title, author, genre, or ISBN with optimized endpoints and pagination."
            />

            <FeatureCard
              icon={<Users className="text-primary h-5 w-5" />}
              title="Customers & workers"
              description="Separate services handle customers and staff, illustrating clear domain boundaries and separation of concerns."
            />

            <FeatureCard
              icon={<Clock className="text-primary h-5 w-5" />}
              title="Loans & due dates"
              description="Track active loans, due dates, and availability in a dedicated loan service with explicit business rules."
            />
          </div>
        </div>
      </section>

      {/* Stack Highlight */}
      <section className="library-section">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-16 md:flex-row md:items-center">
          <div className="flex-1 space-y-4">
            <Badge
              variant="secondary"
              className="bg-secondary/70 inline-flex items-center gap-2 px-3 py-1 text-xs font-medium"
            >
              <Layers className="h-3.5 w-3.5" />
              TECH STACK
            </Badge>

            <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
              Built as a real-world microservice showcase
            </h2>

            <p className="text-muted-foreground text-sm md:text-base">
              The backend is split into focused services for books, workers, customers, and loans.
              Each service owns its own models, validation, and endpoints, and this front-end talks
              to them through a typed HTTP client — exactly how you would structure a production
              system.
            </p>

            <div className="mt-6 grid gap-3 text-sm md:grid-cols-2">
              {stackItems.map((item) => (
                <div
                  key={item.label}
                  className="border-border/70 bg-card/80 flex flex-col gap-1 rounded-2xl border px-3 py-2 shadow-sm"
                >
                  <div className="inline-flex items-center gap-2 text-xs font-medium">
                    <span className="bg-primary/10 flex h-6 w-6 items-center justify-center rounded-full">
                      {item.icon}
                    </span>
                    <span>{item.label}</span>
                  </div>
                  <p className="text-muted-foreground text-[11px]">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex-1">
            <div className="glass-panel feature-card-hover mx-auto max-w-md p-6 text-left">
              <p className="text-muted-foreground text-xs font-semibold tracking-[0.18em] uppercase">
                HIGHLIGHT
              </p>

              <h3 className="mt-3 text-lg font-semibold">Front-end as a portfolio story</h3>

              <p className="text-muted-foreground mt-2 text-sm">
                Rather than being a random UI, this front-end is intentionally designed to show the
                shape of the system: each page corresponds to a microservice, calls the real API,
                and surfaces errors in a controlled, user-friendly way.
              </p>

              <p className="text-muted-foreground mt-3 text-sm">
                It gives reviewers a clear narrative: how you design domains, expose endpoints,
                consume them from a typed client, and present everything with a clean, modern
                interface that would fit in a real product.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

const CARD_SPACING = 190;
const SCROLL_SPEED = 0.25;
const WINDOW_SIZE = 7;

function BookShowcaseSection() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [t, setT] = useState(0);

  useEffect(() => {
    (async () => {
      try {
        const data = await getBooks();
        setBooks(data);
      } catch (err) {
        console.error("Failed to load featured books", err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  // Smooth, continuous scroll
  useEffect(() => {
    if (books.length === 0) return;

    let frameId: number;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = now - lastTime;
      lastTime = now;

      setT((prev) => {
        let next = prev + SCROLL_SPEED * (dt / 1000);
        const len = books.length;
        if (len > 0) {
          next = next % len;
          if (next < 0) next += len;
        }
        return next;
      });

      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [books.length]);

  const half = Math.floor(WINDOW_SIZE / 2);

  return (
    <section className="border-border/60 bg-background/60 border-b py-8 backdrop-blur">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-4 flex items-center justify-between gap-4">
          <div className="space-y-1">
            <Badge variant="secondary" className="px-3 py-1 text-[10px]">
              LIVE CATALOG
            </Badge>
            <h2 className="text-sm font-semibold md:text-base">Recently available books</h2>
            <p className="text-muted-foreground text-[11px]">
              Books glide across the strip — the closer to the center, the stronger the focus.
            </p>
          </div>

          <Button
            asChild
            size="sm"
            variant="outline"
            className="hidden rounded-full text-[11px] md:inline-flex"
          >
            <a href="/books">Open full catalog</a>
          </Button>
        </div>

        <div className="relative overflow-hidden">
          <div className="from-background via-background/70 pointer-events-none absolute inset-y-0 left-0 w-16 bg-linear-to-r to-transparent" />
          <div className="from-background via-background/70 pointer-events-none absolute inset-y-0 right-0 w-16 bg-linear-to-l to-transparent" />

          <div className="relative flex h-72 items-center justify-center md:h-80">
            {loading && (
              <div className="text-muted-foreground flex h-full items-center justify-center text-xs">
                Loading…
              </div>
            )}

            {!loading && books.length === 0 && (
              <div className="text-muted-foreground flex h-full items-center justify-center text-xs">
                No books to display.
              </div>
            )}

            {!loading && books.length > 0 && (
              <>
                {Array.from({ length: WINDOW_SIZE }).map((_, slotIndex) => {
                  const offset = slotIndex - half;
                  const k = Math.floor(t) + offset;

                  const len = books.length;
                  const bookIndex = ((k % len) + len) % len;
                  const book = books[bookIndex];

                  const centerOffset = k - t;
                  const x = centerOffset * CARD_SPACING;

                  const distance = Math.min(Math.abs(centerOffset), 3);

                  const opacity = 1 - distance * 0.3;
                  const scale = 1 - distance * 0.07;

                  return (
                    <div
                      key={`${book.bookId}-${k}`}
                      className="absolute left-1/2"
                      style={{
                        transform: `translateX(${x}px) scale(${scale})`,
                        opacity
                      }}
                    >
                      <MiniBookCard book={book} isCenter={Math.abs(centerOffset) < 0.5} />
                    </div>
                  );
                })}
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function MiniBookCard({ book, isCenter }: { book: Book; isCenter: boolean }) {
  const inStock = book.copiesAvailable > 0;

  return (
    <article
      className={[
        "border-border/60 bg-card/90 flex w-40 flex-col overflow-hidden rounded-2xl border shadow-sm",
        isCenter ? "shadow-lg shadow-black/40" : ""
      ].join(" ")}
    >
      <div className="bg-muted relative aspect-3/4 w-full overflow-hidden">
        {book.imageUrl ? (
          <img src={book.imageUrl} alt={book.title} className="h-full w-full object-cover" />
        ) : (
          <div className="text-muted-foreground flex h-full w-full items-center justify-center text-[10px]">
            No cover
          </div>
        )}
        <div className="from-background/90 pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-linear-to-t to-transparent" />
      </div>
      <div className="flex flex-1 flex-col gap-1 px-2.5 py-2">
        <p className="line-clamp-2 text-[11px] leading-snug font-semibold">{book.title}</p>
        <p className="text-muted-foreground line-clamp-1 text-[10px]">{book.author}</p>
        <div className="mt-1 flex items-center justify-between gap-1">
          <span className="bg-muted rounded-full px-2 py-0.5 text-[9px]">
            {book.genre || "General"}
          </span>
          <span
            className={[
              "rounded-full px-2 py-0.5 text-[9px] font-medium",
              inStock ? "bg-emerald-500/10 text-emerald-400" : "bg-destructive/10 text-destructive"
            ].join(" ")}
          >
            {inStock ? `${book.copiesAvailable}` : "Out"}
          </span>
        </div>
      </div>
    </article>
  );
}
