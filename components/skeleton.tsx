export function Bone({ className = "" }: { className?: string }) {
  return <span aria-hidden="true" className={`skeleton-bone block ${className}`} />;
}
