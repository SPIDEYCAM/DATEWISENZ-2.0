import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Footer } from "./Footer";

interface AppShellProps {
  children: ReactNode;
  className?: string;
}

export function AppShell({ children, className }: AppShellProps) {
  return (
    <div className="flex flex-1 flex-col">
      <main className={cn("flex-1", className)}>{children}</main>

      <Footer />
    </div>
  );
}
