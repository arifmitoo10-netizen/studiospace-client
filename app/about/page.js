import Link from "next/link";

export const metadata = { title: "About Us — StudioSpace" };

const stats = [
  { n: "500+", l: "Verified studios" },
  { n: "12k", l: "Hours booked" },
  { n: "4.8", l: "Average host rating" },
  { n: "24/7", l: "Support coverage" },
];

export default function AboutPage() {
  return (
    <div className="section-wrap">
      <h1 className="section-title">We build the rooms creators need</h1>
      <p className="section-sub">
        StudioSpace started with a simple frustration: great spaces sit empty while creators struggle to find an affordable place to shoot, record or make. We connect the two with transparent pricing and instant booking.
      </p>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.l} className="h-full rounded-2xl bg-base-200 p-6 text-center">
            <p className="text-4xl font-extrabold text-primary">{s.n}</p>
            <p className="mt-1 text-sm opacity-75">{s.l}</p>
          </div>
        ))}
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl bg-base-200 p-8">
          <h2 className="text-2xl font-bold">Our mission</h2>
          <p className="mt-3 leading-relaxed opacity-80">Make professional creative space accessible to everyone, from first-time podcasters to full film crews, and help hosts earn from rooms that would otherwise sit idle.</p>
        </div>
        <div className="rounded-2xl bg-base-200 p-8">
          <h2 className="text-2xl font-bold">What we believe</h2>
          <p className="mt-3 leading-relaxed opacity-80">Pricing should be clear, bookings should be fair, and trust is earned through verified profiles, honest reviews and responsive support.</p>
        </div>
      </div>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/studios" className="btn-brand">Explore Studios</Link>
        <Link href="/add-studio" className="btn btn-outline btn-primary rounded-full">Host Your Space</Link>
      </div>
    </div>
  );
}
