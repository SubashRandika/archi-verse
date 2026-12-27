import { cn } from "@/lib/utils";

/** A stop with a branch leaving it: the smallest possible lesson map. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 26"
      aria-hidden="true"
      className={cn("h-6.5 w-8 shrink-0", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2 9H30M12 9v7l5 5h13" />
      <circle cx="12" cy="9" r="6" fill="var(--hull)" />
    </svg>
  );
}

export function BrandWordmark() {
  return <span className="text-[1.3125rem] leading-none font-bold">Archiverse</span>;
}
