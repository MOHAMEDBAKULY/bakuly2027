import { DashboardLink, WorkLink } from "@/components/state-actions";

export default function NotFound() {
  return (
    <div className="flex min-h-[70dvh] flex-col items-center justify-center py-16 text-center">
      <p className="h-3.5 font-mono text-2xs uppercase tracking-[0.04em] text-micro">404</p>
      <h1 className="mt-3 flex h-9 w-full max-w-sm items-center justify-center text-center text-3xl font-semibold tracking-[-0.02em] text-fg md:text-4xl">
        Nothing here yet
      </h1>
      <p className="mt-3 h-10 w-full max-w-sm text-sm text-body">Page not found. The address doesn&apos;t match a view on this site.</p>
      <div className="mt-6 flex h-10 w-full max-w-sm flex-wrap items-center justify-center gap-2">
        <DashboardLink />
        <WorkLink />
      </div>
    </div>
  );
}
