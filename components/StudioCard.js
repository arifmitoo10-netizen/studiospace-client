"use client";
import Link from "next/link";
import { FaHeart, FaRegHeart, FaStar } from "react-icons/fa6";
import { FiMapPin } from "react-icons/fi";
import { useAuth } from "./AuthProvider";

export function RatingBadge({ rating, count }) {
  return (
    <span className="badge badge-warning gap-1 font-semibold">
      <FaStar className="h-3 w-3" />
      {rating ? rating.toFixed(1) : "New"}
      {count ? <span className="opacity-70">({count})</span> : null}
    </span>
  );
}

export default function StudioCard({ studio }) {
  const { wishlist, toggleWish } = useAuth();
  const saved = wishlist?.includes(studio._id);

  return (
    <div className="card h-full overflow-hidden bg-base-200 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <figure className="relative">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={studio.image} alt={studio.title} className="card-img" loading="lazy" />
        <span className="badge badge-primary absolute left-3 top-3">{studio.category}</span>
        <button
          onClick={() => toggleWish(studio._id)}
          aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
          className="btn btn-circle btn-sm absolute right-3 top-3 border-0 bg-base-100/90"
        >
          {saved ? <FaHeart className="text-error" /> : <FaRegHeart />}
        </button>
      </figure>
      <div className="card-body flex flex-col gap-2 p-5">
        <div className="flex items-center justify-between gap-2">
          <RatingBadge rating={studio.rating} count={studio.reviewCount} />
          <span className="text-lg font-extrabold text-primary">
            ${studio.hourlyRate} <span className="text-xs font-medium opacity-70">/ hr</span>
          </span>
        </div>
        <h3 className="line-clamp-1 text-lg font-bold">{studio.title}</h3>
        <p className="flex items-center gap-1 text-sm opacity-70">
          <FiMapPin className="shrink-0" /> <span className="line-clamp-1">{studio.location}</span>
        </p>
        <div className="mt-auto pt-3">
          <Link href={`/studios/${studio._id}`} className="btn-brand w-full">View Details</Link>
        </div>
      </div>
    </div>
  );
}
