import { TbAperture } from "react-icons/tb";

export function Spinner({ label = "Loading..." }) {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3">
      <TbAperture className="h-14 w-14 animate-spin text-primary" style={{ animationDuration: "2s" }} />
      <p className="text-sm opacity-70">{label}</p>
    </div>
  );
}

export function CardSkeleton({ count = 6 }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="card bg-base-200 shadow-sm">
          <div className="skeleton h-52 w-full rounded-b-none" />
          <div className="space-y-3 p-5">
            <div className="skeleton h-4 w-24" />
            <div className="skeleton h-6 w-3/4" />
            <div className="skeleton h-4 w-1/2" />
            <div className="skeleton h-10 w-full" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function RowSkeleton({ rows = 4 }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="skeleton h-20 w-full" />
      ))}
    </div>
  );
}
