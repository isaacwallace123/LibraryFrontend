import { BookOpen } from "lucide-react";
import { Badge } from "@shared/ui/Badge";
import { Button } from "@shared/ui/Button";
import type { Book } from "@features/books/types/book";

interface BookCardProps {
  book: Book;
  onView?: () => void;
}

export function BookCard({ book, onView }: BookCardProps) {
  const inStock = book.copiesAvailable > 0;

  return (
    <article className="group border-border/70 bg-card/90 flex flex-col overflow-hidden rounded-2xl border shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-black/30">
      {/* Cover */}
      <div className="bg-muted relative aspect-3/4 w-full overflow-hidden">
        {book.imageUrl ? (
          <img
            src={book.imageUrl}
            alt={book.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="text-muted-foreground flex h-full w-full items-center justify-center text-xs">
            No cover
          </div>
        )}

        <div className="from-background/80 pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-linear-to-t to-transparent" />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col gap-2 px-3 py-3">
        <div className="flex items-center justify-between gap-2">
          <Badge
            variant="outline"
            className="border-primary/40 bg-primary/5 text-[10px] font-medium tracking-wide uppercase"
          >
            {book.genre || "Uncategorized"}
          </Badge>

          <span
            className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
              inStock ? "bg-emerald-500/10 text-emerald-400" : "bg-destructive/10 text-destructive"
            }`}
          >
            {inStock ? `${book.copiesAvailable} available` : "Out of copies"}
          </span>
        </div>

        <h3 className="line-clamp-2 text-sm leading-snug font-semibold">{book.title}</h3>
        <p className="text-muted-foreground text-xs">
          by <span className="font-medium">{book.author}</span>
        </p>

        <div className="mt-2 flex items-center justify-between gap-2">
          <Button
            size="sm"
            variant="outline"
            className="h-7 rounded-full px-3 text-[11px]"
            onClick={onView}
          >
            View details
          </Button>
          <Button size="icon" variant="ghost" className="h-7 w-7 rounded-full text-[11px]">
            <BookOpen className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>
    </article>
  );
}
