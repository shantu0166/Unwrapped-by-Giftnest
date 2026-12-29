import type { ReactNode } from "react";
import { Button } from "./Button";

export function Loading({ label = "Wrapping your gift" }: { label?: string }) {
  return (
    <div role="status" className="grid place-items-center gap-4 py-20">
      <span className="size-10 animate-spin rounded-full border-2 border-accent/25 border-t-accent motion-reduce:animate-none" />
      <p className="text-muted">{label}</p>
    </div>
  );
}

export function Empty({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="grid justify-items-center gap-5 py-20 text-center">
      <span aria-hidden className="stamp">nothing here yet</span>
      <h2 className="text-3xl md:text-4xl">{title}</h2>
      {children}
    </div>
  );
}

export function ErrorState({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <Empty title="That didn't load">
      <p role="alert" className="text-muted">{message}</p>
      {onRetry && <Button onClick={onRetry}>Try again</Button>}
    </Empty>
  );
}
