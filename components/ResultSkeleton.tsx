/**
 * Displays 3 animated skeleton placeholder cards while waiting for the API response.
 */
export default function ResultSkeleton() {
  return (
    <div
      className="space-y-4"
      role="status"
      aria-live="polite"
      aria-label="Generating 3 paraphrased versions"
    >
      <span className="sr-only">Generating 3 paraphrased versions...</span>
      {[1, 2, 3].map((item) => (
        <div
          key={item}
          className="animate-pulse rounded-xl border border-slate-200 bg-[#F5F7FA] p-4"
        >
          <div className="mb-3 flex items-center justify-between">
            <div className="h-6 w-20 rounded-md bg-slate-200" />
            <div className="h-7 w-16 rounded-lg bg-slate-200" />
          </div>
          <div className="space-y-2.5">
            <div className="h-4 w-full rounded bg-slate-200" />
            <div className="h-4 w-11/12 rounded bg-slate-200" />
            <div className="h-4 w-3/4 rounded bg-slate-200" />
          </div>
        </div>
      ))}
    </div>
  );
}
