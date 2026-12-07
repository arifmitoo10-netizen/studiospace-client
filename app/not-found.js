import Link from "next/link";

export const metadata = { title: "Page not found — StudioSpace" };

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-4 text-center">
      <svg viewBox="0 0 240 200" className="mb-6 w-64" role="img" aria-label="Empty studio with a spotlight">
        <polygon points="120,20 70,170 170,170" fill="currentColor" opacity="0.12" className="text-primary" />
        <rect x="108" y="8" width="24" height="18" rx="4" fill="currentColor" className="text-primary" />
        <line x1="120" y1="0" x2="120" y2="8" stroke="currentColor" strokeWidth="3" />
        <ellipse cx="120" cy="172" rx="60" ry="10" fill="currentColor" opacity="0.15" />
        <rect x="104" y="120" width="32" height="50" rx="4" fill="currentColor" opacity="0.7" />
        <circle cx="120" cy="104" r="14" fill="currentColor" opacity="0.7" />
        <text x="120" y="70" textAnchor="middle" fontSize="26" fontWeight="800" fill="currentColor" className="text-primary">404</text>
      </svg>
      <h1 className="section-title">This set is empty</h1>
      <p className="section-sub">The page you are looking for has wrapped and left the building. Let&apos;s get you back to the action.</p>
      <Link href="/" className="btn-brand mt-8">Return to Home</Link>
    </div>
  );
}
