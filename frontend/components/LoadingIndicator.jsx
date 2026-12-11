export function LoadingSpinner({ className = "h-4 w-4" }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block animate-spin rounded-full border-2 border-current border-r-transparent ${className}`}
    />
  );
}

export default function LoadingScreen({ label = "Loading…" }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[40vh] w-full flex-col items-center justify-center gap-3 text-sm font-medium text-slate-600"
    >
      <LoadingSpinner className="h-6 w-6 text-blue-700" />
      <span>{label}</span>
    </div>
  );
}
