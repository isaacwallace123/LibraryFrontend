import { useState } from "react";
import { NavLink } from "react-router-dom";
import { BookOpen, Github, Menu, X } from "lucide-react";
import { Button } from "@shared/ui/Button";
import { Badge } from "@shared/ui/Badge";
import { ThemeToggle } from "@shared/ui/ThemeToggle";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/books", label: "Books" },
  { to: "/customers", label: "Customers" },
  { to: "/workers", label: "Workers" }
];

export function AppHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="border-border/60 bg-background/80 supports-backdrop-filter:bg-background/60 sticky top-0 z-40 border-b backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:py-2.5">
        <div className="flex items-center gap-2">
          <span className="bg-primary/10 inline-flex h-8 w-8 items-center justify-center rounded-xl">
            <BookOpen className="text-primary h-4 w-4" />
          </span>
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-semibold tracking-tight">Library Microservice</span>
            <div className="flex items-center gap-1">
              <Badge variant="secondary" className="h-4 px-2 text-[10px] font-medium">
                Demo project
              </Badge>
            </div>
          </div>
        </div>

        <nav className="hidden items-center gap-6 text-sm md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                [
                  "text-xs font-medium transition-colors",
                  isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                ].join(" ")
              }
              end={item.to === "/"}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />

          <Button
            asChild
            variant="outline"
            size="sm"
            className="hidden rounded-full text-xs md:inline-flex"
          >
            <a href="https://github.com/isaacwallace123/LibraryFrontend" target="_blank">
              <Github className="mr-1.5 h-3.5 w-3.5" />
              GitHub
            </a>
          </Button>

          <Button
            variant="outline"
            size="icon"
            className="inline-flex h-8 w-8 rounded-full md:hidden"
            onClick={() => setOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </Button>
        </div>
      </div>

      {open && (
        <div className="border-border/60 bg-background/95 border-t px-4 pt-2 pb-3 md:hidden">
          <nav className="flex flex-col gap-1 text-sm">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  [
                    "rounded-lg px-2 py-1.5 text-xs font-medium transition-colors",
                    isActive
                      ? "bg-secondary/80 text-secondary-foreground"
                      : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                  ].join(" ")
                }
                onClick={() => setOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}

            <Button
              asChild
              variant="outline"
              size="sm"
              className="mt-2 w-full rounded-full text-xs"
            >
              <a href="https://github.com/NathanRoos/Library-Microservice" target="_blank">
                <Github className="mr-1.5 h-3.5 w-3.5" />
                GitHub
              </a>
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
