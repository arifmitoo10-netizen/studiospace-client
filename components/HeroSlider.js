"use client";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";

const slides = [
  {
    img: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=1800&q=80&auto=format&fit=crop",
    title: "Find the room where your idea comes alive",
    text: "Daylight lofts, cinema stages and cyc walls, bookable by the hour from verified local hosts.",
  },
  {
    img: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=1800&q=80&auto=format&fit=crop",
    title: "Record your next track in a pro suite",
    text: "Treated rooms, vocal booths and studio monitors without the cost of building your own.",
  },
  {
    img: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=1800&q=80&auto=format&fit=crop",
    title: "Turn your spare space into a studio income",
    text: "List your room, set your hourly rate and let creators book it. You stay in control.",
  },
];

export default function HeroSlider() {
  return (
    <section>
      <Swiper
        modules={[Autoplay, EffectFade, Navigation, Pagination]}
        effect="fade"
        loop
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        navigation
        className="h-[70vh] min-h-[460px]"
      >
        {slides.map((s) => (
          <SwiperSlide key={s.title}>
            <div className="relative h-full w-full">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.img} alt={s.title} className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/10" />
              <div className="relative mx-auto flex h-full max-w-7xl items-center px-6 sm:px-10">
                <div className="max-w-2xl text-white">
                  <span className="mb-4 inline-block rounded-full bg-primary px-4 py-1 text-xs font-bold uppercase tracking-widest text-primary-content">
                    StudioSpace
                  </span>
                  <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">{s.title}</h1>
                  <p className="mt-4 max-w-xl text-base text-white/85 sm:text-lg">{s.text}</p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Link href="/studios" className="btn-brand btn-lg">Explore Studios</Link>
                    <Link href="/studios" className="btn btn-lg rounded-full border-white/70 bg-transparent font-semibold text-white hover:bg-white hover:text-black">
                      Host Your Space
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
