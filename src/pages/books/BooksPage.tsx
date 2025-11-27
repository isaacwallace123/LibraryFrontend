import { useEffect, useState } from "react";
import { BookOpen } from "lucide-react";
import { Badge } from "@shared/ui/Badge";
import { Button } from "@shared/ui/Button";
import { getBooks } from "@features/books/api";
import type { Book } from "@features/books/types/book";
import { BookCard } from "@shared/ui/BookCard";

export function BooksPage() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const data = await getBooks();
        setBooks(data);
      } catch (err) {
        console.error("Failed to load books", err);
        setError("Failed to load books. Please try again later.");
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
              <BookOpen className="h-3.5 w-3.5" />
              BOOKS
            </Badge>
            <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">Library catalog</h1>
            <p className="text-muted-foreground max-w-xl text-sm">
              Browse all books currently available in the system. This page calls the{" "}
              <code>/v1/books</code> API through the gateway.
            </p>
          </div>

          <div className="flex gap-3">
            <Button variant="outline" className="rounded-full">
              Export list
            </Button>
            <Button className="bg-primary text-primary-foreground rounded-full">+ Add book</Button>
          </div>
        </header>

        <main className="space-y-4">
          {loading && (
            <div className="glass-panel text-muted-foreground rounded-2xl border p-6 text-sm">
              Loading books…
            </div>
          )}

          {error && !loading && (
            <div className="glass-panel border-destructive/40 bg-destructive/5 text-destructive rounded-2xl border p-4 text-sm">
              {error}
            </div>
          )}

          {!loading && !error && (
            <div className="space-y-3">
              <div className="glass-panel bg-card/70 text-muted-foreground flex items-center justify-between rounded-2xl border px-4 py-3 text-xs">
                <span>
                  Showing <strong>{books.length}</strong> book
                  {books.length === 1 ? "" : "s"}
                </span>
                <span className="hidden md:inline">
                  Covers, genres, and availability pulled live from the <code>/v1/books</code> API.
                </span>
              </div>

              <div className="glass-panel bg-card/80 rounded-2xl border p-4 shadow-sm">
                {books.length === 0 ? (
                  <div className="text-muted-foreground p-6 text-center text-xs">
                    No books found.
                  </div>
                ) : (
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {books.map((book) => (
                      <BookCard
                        key={book.bookId}
                        book={book}
                        onView={() => setSelectedBook(book)}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </main>
      </div>

      {selectedBook && (
        <BookDetailsModal book={selectedBook} onClose={() => setSelectedBook(null)} />
      )}
    </div>
  );
}

function BookDetailsModal({ book, onClose }: { book: Book; onClose: () => void }) {
  const apiLink = book.links.find((l) => l.rel === "self")?.href ?? book.links[0]?.href;

  const inStock = book.copiesAvailable > 0;

  return (
    <div className="bg-background/70 fixed inset-0 z-50 flex items-center justify-center backdrop-blur-md">
      <button
        className="absolute inset-0 h-full w-full cursor-default"
        onClick={onClose}
        aria-label="Close book details"
      />

      <article className="border-border/70 bg-card/95 relative z-10 flex w-full max-w-3xl flex-col overflow-hidden rounded-2xl border shadow-2xl shadow-black/50 md:flex-row">
        <div className="bg-muted relative hidden w-1/3 overflow-hidden md:block">
          {book.imageUrl ? (
            <img
              src={book.imageUrl}
              alt={book.title}
              className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
            />
          ) : (
            <div className="text-muted-foreground flex h-full w-full items-center justify-center text-xs">
              No cover
            </div>
          )}
          <div className="from-background/80 pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-linear-to-t to-transparent" />
        </div>

        <div className="flex flex-1 flex-col gap-4 px-5 py-4 md:px-6 md:py-5">
          <header className="flex items-start justify-between gap-3">
            <div className="space-y-1">
              <p className="text-primary text-[11px] font-semibold tracking-[0.16em] uppercase">
                BOOK DETAILS
              </p>
              <h2 className="text-base leading-snug font-semibold md:text-lg">{book.title}</h2>
              <p className="text-muted-foreground text-xs">
                by <span className="font-medium">{book.author}</span>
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
          </header>

          <section className="flex flex-wrap items-center gap-2 text-xs">
            <Badge
              variant="outline"
              className="border-primary/40 bg-primary/5 text-[10px] font-medium tracking-wide uppercase"
            >
              {book.genre || "Uncategorized"}
            </Badge>

            <span
              className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
                inStock
                  ? "bg-emerald-500/10 text-emerald-400"
                  : "bg-destructive/10 text-destructive"
              }`}
            >
              {inStock
                ? `${book.copiesAvailable} copie${book.copiesAvailable === 1 ? "" : "s"} available`
                : "Out of copies"}
            </span>

            <span className="bg-muted text-muted-foreground rounded-full px-2 py-0.5 text-[10px]">
              ID: <span className="font-mono">{book.bookId}</span>
            </span>
          </section>

          <section className="text-muted-foreground space-y-2 text-xs">
            <p>
              This book is managed through the <code>/v1/books</code> microservice and exposed via
              the API gateway. Use this view in the portfolio to demonstrate how front-end
              components consume a typed client and render domain data in a clean, modern UI.
            </p>
            <p>
              You can extend this dialog to show things like a borrowing history, recommendations,
              or related titles — all driven by your backend services.
            </p>
          </section>

          <footer className="mt-2 flex flex-wrap items-center justify-between gap-3">
            <div className="text-muted-foreground text-[11px]">
              {apiLink ? "Open the raw API representation for this book." : null}
            </div>

            <div className="flex gap-2">
              {apiLink && (
                <Button
                  asChild
                  size="sm"
                  variant="outline"
                  className="h-8 rounded-full px-3 text-[11px]"
                >
                  <a href={apiLink} target="_blank" rel="noreferrer">
                    Open API link
                  </a>
                </Button>
              )}

              <Button size="sm" className="h-8 rounded-full px-3 text-[11px]">
                Mark as borrowed
              </Button>
            </div>
          </footer>
        </div>
      </article>
    </div>
  );
}
