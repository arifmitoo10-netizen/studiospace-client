import Link from "next/link";
import { HowBookingWorks, HostGuarantee } from "@/components/HomeSections";

export const metadata = { title: "How It Works — StudioSpace" };

const faqs = [
  { q: "Do I pay when I send a request?", a: "No. A request is sent as Pending. The host confirms it, and only confirmed slots are locked on the calendar." },
  { q: "What if two creators want the same hour?", a: "Once a booking is confirmed, any request that overlaps that time is rejected, so double-booking is never possible." },
  { q: "How do I become a host?", a: "Create a free account, open Add New Studio, and publish your space in a couple of minutes." },
  { q: "Can I cancel?", a: "Yes. You can cancel any booking while it is still pending from the My Bookings page." },
];

export default function HowItWorksPage() {
  return (
    <>
      <HowBookingWorks />
      <HostGuarantee />
      <section className="section-wrap">
        <h2 className="section-title">Frequently asked questions</h2>
        <div className="mt-8 space-y-3">
          {faqs.map((f) => (
            <div key={f.q} className="collapse collapse-arrow bg-base-200">
              <input type="checkbox" aria-label={f.q} />
              <div className="collapse-title font-semibold">{f.q}</div>
              <div className="collapse-content opacity-80"><p>{f.a}</p></div>
            </div>
          ))}
        </div>
        <Link href="/studios" className="btn-brand mt-10">Start exploring</Link>
      </section>
    </>
  );
}
