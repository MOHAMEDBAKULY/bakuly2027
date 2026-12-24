/** Status chip for work that is still active. Dot size stays 6px so the beep cannot shift layout. */
export function InProgressChip() {
  return (
    <p className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#86efac] bg-[#bbf7d0] px-2 py-0.5 font-mono text-2xs text-[#14532d]">
      <span className="in-progress-dot" aria-hidden="true" />
      In progress
    </p>
  );
}
