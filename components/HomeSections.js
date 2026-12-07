"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import StudioCard from "./StudioCard";
import EmptyState from "./EmptyState";
import { CardSkeleton } from "./Loaders";
import { api } from "@/lib/api";
import { CATEGORY_CARDS } from "@/lib/constants";

export function FeaturedStudios() {
  const [studios, setStudios] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    api("/studios?featured=1")
      .then(setStudios)
      .catch(() => {
        setFailed(true);
        setStudios([]);
      });
  }, []);

  return (
    <section className="section-wrap">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="section-title">Featured Studios</h2>
          <p className="section-sub">Our top-rated creative spaces right now, picked by the creators who booked them.</p>
        </div>
        <Link href="/studios" className="btn btn-outline btn-primary rounded-full">See all studios</Link>
      </div>
      {!studios ? (
        <CardSkeleton />
      ) : studios.length === 0 ? (
        <EmptyState
          title={failed ? "We couldn't load studios" : "No studios listed yet"}
          text={failed ? "Please refresh the page in a moment." : "Be the first host to list a space on StudioSpace."}
          href="/add-studio"
          cta="Host Your Space"
        />
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {studios.map((s) => <StudioCard key={s._id} studio={s} />)}
        </div>
      )}
    </section>
  );
}

export function Categories() {
  return (
    <section className="bg-base-200">
      <div className="section-wrap">
        <h2 className="section-title">Browse by Studio Category</h2>
        <p className="section-sub">Pick the kind of space your project needs and jump straight to matching studios.</p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {CATEGORY_CARDS.map((c) => (
            <Link
              key={c.value}
              href={`/studios?category=${encodeURIComponent(c.value)}`}
              className="group flex h-full flex-col items-start rounded-2xl border border-base-300 bg-base-100 p-6 transition hover:-translate-y-1 hover:border-primary hover:shadow-lg"
            >
              <span className="text-4xl">{c.emoji}</span>
              <h3 className="mt-4 text-lg font-bold group-hover:text-primary">{c.label}</h3>
              <p className="mt-1 text-sm opacity-70">{c.text}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

const steps = [
  { n: "1", title: "Discover Spaces", text: "Search by category, city and budget to find studios that fit your shoot." },
  { n: "2", title: "Select Shoot Hours", text: "Pick a date and your start and end time. The total updates instantly." },
  { n: "3", title: "Book Instantly", text: "Send your request in one click. Hosts confirm and your slot is locked in." },
  { n: "4", title: "Create & Produce", text: "Arrive, set up and make something great. Leave a review when you wrap." },
];

export function HowBookingWorks() {
  return (
    <section className="section-wrap">
      <h2 className="section-title">How Booking Works</h2>
      <p className="section-sub">From first search to final cut in four simple steps.</p>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((s) => (
          <div key={s.n} className="relative h-full rounded-2xl bg-base-200 p-6">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-xl font-extrabold text-primary-content">
              {s.n}
            </span>
            <h3 className="mt-4 text-lg font-bold">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed opacity-75">{s.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

const guarantees = [
  { icon: "🛡️", title: "Liability Protection", text: "Every confirmed booking is backed by host and creator protection terms." },
  { icon: "✅", title: "Verified Profiles", text: "Hosts and creators sign in with verified accounts, so you know who you are working with." },
  { icon: "🎛️", title: "Equipment Safety", text: "Listings state their gear and amenities upfront, and deposits keep equipment looked after." },
  { icon: "💬", title: "24/7 Host Support", text: "Our support team is on call around the clock for last-minute changes and problems." },
];

export function HostGuarantee() {
  return (
    <section className="bg-base-200">
      <div className="section-wrap">
        <h2 className="section-title">Host Guarantee & Creator Support</h2>
        <p className="section-sub">Book and host with confidence. These assurances come with every StudioSpace booking.</p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {guarantees.map((g) => (
            <div key={g.title} className="h-full rounded-2xl border border-base-300 bg-base-100 p-6">
              <span className="text-4xl">{g.icon}</span>
              <h3 className="mt-4 text-lg font-bold">{g.title}</h3>
              <p className="mt-2 text-sm leading-relaxed opacity-75">{g.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
