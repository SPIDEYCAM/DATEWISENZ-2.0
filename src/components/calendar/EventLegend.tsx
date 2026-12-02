export function EventLegend() {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-border/70 pt-3 text-[11px] text-muted-foreground">
      <div className="flex items-center gap-1.5">
        <span aria-hidden="true" className="size-2 rounded-full bg-primary" />
        <span>Agreement Date</span>
      </div>

      <div className="flex items-center gap-1.5">
        <span
          aria-hidden="true"
          className="size-2 rounded-full bg-violet-600 dark:bg-violet-400"
        />
        <span>Settlement Date</span>
      </div>

      <div className="flex items-center gap-1.5">
        <span
          aria-hidden="true"
          className="size-2 rounded-full border border-muted-foreground bg-transparent"
        />
        <span>Other Deadline</span>
      </div>
    </div>
  );
}
