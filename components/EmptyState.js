import Link from "next/link";

export default function EmptyState({ icon = "🎞️", title, text, href, cta }) {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center rounded-2xl border border-dashed border-base-300 bg-base-200/60 px-6 py-14 text-center">
      <div className="mb-4 text-5xl">{icon}</div>
      <h3 className="text-xl font-bold">{title}</h3>
      <p className="mt-2 opacity-70">{text}</p>
      {href && (
        <Link href={href} className="btn-brand mt-6">
          {cta}
        </Link>
      )}
    </div>
  );
}
