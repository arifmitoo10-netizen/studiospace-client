"use client";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import StudioCard from "@/components/StudioCard";
import EmptyState from "@/components/EmptyState";
import { CardSkeleton } from "@/components/Loaders";
import { api } from "@/lib/api";
import { CATEGORIES } from "@/lib/constants";

function Explore() {
  const params = useSearchParams();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(params.get("category") || "All");
  const [sort, setSort] = useState("newest");
  const [maxPrice, setMaxPrice] = useState("");
  const [studios, setStudios] = useState(null);

  useEffect(() => {
    setCategory(params.get("category") || "All");
  }, [params]);

  useEffect(() => {
    setStudios(null);
    const t = setTimeout(() => {
      const q = new URLSearchParams({ sort });
      if (search) q.set("search", search);
      if (category !== "All") q.set("category", category);
      if (maxPrice) q.set("maxPrice", maxPrice);
      api(`/studios?${q}`).then(setStudios).catch(() => setStudios([]));
    }, 300);
    return () => clearTimeout(t);
  }, [search, category, sort, maxPrice]);

  const reset = () => {
    setSearch("");
    setCategory("All");
    setSort("newest");
    setMaxPrice("");
  };

  return (
    <div className="section-wrap">
      <h1 className="section-title">Explore Studios</h1>
      <p className="section-sub">Search, filter and compare creative spaces. Every listing shows its hourly rate upfront.</p>

      <div className="mt-8 grid gap-3 rounded-2xl bg-base-200 p-4 sm:grid-cols-2 lg:grid-cols-4">
        <input className="input w-full" placeholder="Search by name or city" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select className="select w-full" value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="All">All categories</option>
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
        <select className="select w-full" value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="newest">Newest first</option>
          <option value="rating">Top rated</option>
          <option value="price_asc">Price: low to high</option>
          <option value="price_desc">Price: high to low</option>
        </select>
        <input type="number" min="1" className="input w-full" placeholder="Max $ / hour" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} />
      </div>

      <div className="mt-8">
        {!studios ? (
          <CardSkeleton />
        ) : studios.length === 0 ? (
          <div className="space-y-4 text-center">
            <EmptyState title="No studios match your search" text="Try a different keyword, category or price, or clear the filters to see everything." />
            <button onClick={reset} className="btn-brand">Clear filters</button>
          </div>
        ) : (
          <>
            <p className="mb-4 text-sm opacity-70">{studios.length} studio{studios.length > 1 ? "s" : ""} found</p>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {studios.map((s) => <StudioCard key={s._id} studio={s} />)}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default function StudiosPage() {
  return (
    <Suspense fallback={<div className="section-wrap"><CardSkeleton /></div>}>
      <Explore />
    </Suspense>
  );
}
