import { Link } from "react-router-dom";
import { AlertTriangle, Home, RefreshCcw } from "lucide-react";
import { Button } from "@shared/ui/Button";
import { Badge } from "@shared/ui/Badge";

interface ErrorPageProps {
  status?: number;
  title?: string;
  message?: string;
  onRetry?: () => void;
}

export default function ErrorPage({
  status = 404,
  title = "Page not found",
  message = "An unexpected error occurred. Please try again later.",
  onRetry,
}: ErrorPageProps) {
  const is404 = status === 404;

  return (
    <div className="flex min-h-screen items-center justify-center bg-library-hero px-6">
      <div className="glass-panel w-full max-w-lg p-10">
        <div className="space-y-8 text-center">
          {/* Icon */}
          <div className="relative flex justify-center">
            <div className="absolute h-24 w-24 rounded-full bg-red-500/10 blur-xl" />
            <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-red-500/10">
              <AlertTriangle className="h-10 w-10 text-red-400" />
            </div>
          </div>

          {/* Title & Badge */}
          <div className="space-y-3">
            <div className="flex items-center justify-center gap-2">
              <h1 className="text-2xl font-bold text-foreground">
                {title}
              </h1>

              <Badge variant="destructive" className="text-xs">
                {status}
              </Badge>
            </div>

            <p className="mx-auto max-w-sm text-sm text-muted-foreground">
              {message}
            </p>
          </div>

          {/* Buttons */}
          <div className="flex flex-col gap-3">
            {onRetry && (
              <Button
                onClick={onRetry}
                className="bg-gradient-kleff w-full font-semibold text-black hover:brightness-110"
              >
                <RefreshCcw className="mr-2 h-4 w-4" />
                Retry
              </Button>
            )}

            <Button asChild variant="outline" className="w-full">
              <Link to="/">
                <Home className="mr-2 h-4 w-4" />
                Go home
              </Link>
            </Button>
          </div>

          {/* 404 extra hint */}
          {is404 && (
            <p className="text-xs text-muted-foreground">
              The page you&apos;re looking for doesn&apos;t exist or has been
              moved.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
