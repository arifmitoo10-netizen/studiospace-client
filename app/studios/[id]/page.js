"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { FaStar } from "react-icons/fa6";
import { FiCheckCircle, FiMapPin, FiUsers } from "react-icons/fi";
import { api } from "@/lib/api";
import { useAuth } from "@/components/AuthProvider";
import BookingModal from "@/components/BookingModal";
import { RatingBadge } from "@/components/StudioCard";
import EmptyState from "@/components/EmptyState";
import { Spinner } from "@/components/Loaders";

export default function StudioDetails() {
  const { id } = useParams();
  const { user, jwtReady } = useAuth();
  const [studio, setStudio] = useState(null);
  const [missing, setMissing] = useState(false);
  const [open, setOpen] = useState(false);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [posting, setPosting] = useState(false);

  const load = () =>
    api(`/studios/${id}`).then(setStudio).catch(() => setMissing(true));

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const postReview = async (e) => {
    e.preventDefault();
    if (!user) return toast.error("Please log in to leave a review");
    if (!jwtReady) return toast.error("Still securing your session, try again in a second");
    setPosting(true);
    try {
      await api(`/studios/${id}/reviews`, { method: "POST", body: { rating, comment } });
      toast.success("Thanks for your review!");
      setComment("");
      await load();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setPosting(false);
    }
  };

  if (missing)
    return (
      <div className="section-wrap">
        <EmptyState icon="🎬" title="Studio not found" text="This listing may have been removed by its host." href="/studios" cta="Explore Studios" />
      </div>
    );
  if (!studio) return <Spinner label="Loading studio..." />;

  const images = [studio.image, ...(studio.gallery || [])];
  const isOwner = user?.email === studio.ownerEmail;

  return (
    <div className="section-wrap">
      <div className="grid gap-10 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Swiper modules={[Navigation, Pagination]} navigation pagination={{ clickable: true }} className="overflow-hidden rounded-2xl">
            {images.map((src, i) => (
              <SwiperSlide key={i}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt={`${studio.title} photo ${i + 1}`} className="h-72 w-full object-cover sm:h-[28rem]" />
              </SwiperSlide>
            ))}
          </Swiper>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="badge badge-primary">{studio.category}</span>
            <RatingBadge rating={studio.rating} count={studio.reviewCount} />
          </div>
          <h1 className="section-title mt-3">{studio.title}</h1>
          <p className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 opacity-75">
            <span className="flex items-center gap-1"><FiMapPin /> {studio.location}</span>
            <span className="flex items-center gap-1"><FiUsers /> Up to {studio.capacity} people</span>
          </p>

          <h2 className="mt-8 text-xl font-bold">About this space</h2>
          <p className="mt-2 whitespace-pre-line leading-relaxed opacity-80">{studio.overview}</p>

          <h2 className="mt-8 text-xl font-bold">Amenities</h2>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {studio.amenities?.map((a) => (
              <li key={a} className="flex items-center gap-2"><FiCheckCircle className="text-success" /> {a}</li>
            ))}
          </ul>

          <h2 className="mt-10 text-xl font-bold">Reviews ({studio.reviewCount || 0})</h2>
          <div className="mt-4 space-y-4">
            {studio.reviews?.length ? (
              studio.reviews.map((r) => (
                <div key={r.email} className="rounded-xl bg-base-200 p-4">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold">{r.name}</p>
                    <span className="flex items-center gap-1 text-warning"><FaStar /> {r.rating}</span>
                  </div>
                  <p className="mt-1 text-sm opacity-80">{r.comment}</p>
                </div>
              ))
            ) : (
              <p className="opacity-70">No reviews yet. Be the first to share your experience.</p>
            )}
          </div>

          {user && !isOwner && (
            <form onSubmit={postReview} className="mt-6 space-y-3 rounded-2xl border border-base-300 p-5">
              <h3 className="font-bold">Leave a review</h3>
              <select className="select w-40" value={rating} onChange={(e) => setRating(Number(e.target.value))}>
                {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} star{n > 1 ? "s" : ""}</option>)}
              </select>
              <textarea className="textarea w-full" rows={3} required minLength={5} placeholder="How was your session?" value={comment} onChange={(e) => setComment(e.target.value)} />
              <button className="btn-brand" disabled={posting}>{posting ? <span className="loading loading-spinner loading-sm" /> : "Post Review"}</button>
            </form>
          )}
        </div>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl bg-base-200 p-6">
            <p className="text-3xl font-extrabold text-primary">${studio.hourlyRate}<span className="text-base font-medium opacity-70"> / hour</span></p>
            <p className="mt-1 text-sm opacity-70">Refundable security deposit: ${studio.deposit || 0}</p>
            {isOwner ? (
              <Link href={`/studios/edit/${studio._id}`} className="btn-brand mt-5 w-full">Edit Your Listing</Link>
            ) : (
              <button onClick={() => setOpen(true)} className="btn-brand mt-5 w-full">Book Workspace Now</button>
            )}
          </div>
          <div className="rounded-2xl bg-base-200 p-6">
            <h3 className="mb-4 font-bold">Hosted by</h3>
            <div className="flex items-center gap-3">
              <div className="avatar">
                <div className="h-14 w-14 rounded-full">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={studio.ownerPhoto || "https://i.ibb.co/4pDNDk1/avatar.png"} alt={studio.ownerName} referrerPolicy="no-referrer" />
                </div>
              </div>
              <div>
                <p className="font-semibold">{studio.ownerName}</p>
                <p className="text-sm opacity-70">{studio.ownerEmail}</p>
              </div>
            </div>
          </div>
        </aside>
      </div>
      <BookingModal studio={studio} open={open} onClose={() => setOpen(false)} />
    </div>
  );
}
