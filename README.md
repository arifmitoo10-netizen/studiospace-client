# StudioSpace — Peer-to-Peer Creative Studio Marketplace

**Live site:** https://your-studiospace.vercel.app  *(deploy করার পর এই URL বদলে দিন)*
**Server repo:** https://github.com/your-username/studiospace-server

StudioSpace lets creators discover and book photo studios, film stages, podcast lounges, music suites and art workshops by the hour, and lets hosts list and manage their spaces.

## Features

- 🔎 **Explore & filter** studios by keyword, category, max price and sort order, with skeleton loaders and friendly empty states
- 🏠 **Rich home page**: Swiper hero slider (3 slides), 6 featured studios from MongoDB (`.limit(6)`), category cards that pre-select filters, How Booking Works and Host Guarantee sections
- 🔐 **BetterAuth** email/password + Google login, password rules (uppercase, lowercase, 6+ chars), private routes that survive page reloads
- 🛡️ **JWT in HTTPOnly cookies** — all mutations return `401 Unauthorized` without a valid cookie
- 📅 **Double-booking prevention** — new requests are checked against Confirmed bookings for overlapping times
- 🧾 **Studio CRUD** with imgbb image upload, delete confirmation modal, owner-only edit/delete
- 📋 **Booking flow**: Pending → Confirmed → Completed / Cancelled; hosts confirm from the Dashboard; creators can cancel pending bookings
- 🌗 **Light / Dark theme toggle** (saved per browser)
- 📄 **PDF invoice** download for confirmed bookings, ❤️ **wishlist**, ⭐ **reviews**
- 🔔 react-hot-toast notifications and custom modals everywhere (no `alert()`)

## Tech Stack

Next.js 15 (App Router) · JavaScript · Tailwind CSS 4 + DaisyUI 5 · BetterAuth (MongoDB adapter) · JWT · Swiper · react-hot-toast · jsPDF · Express + MongoDB (server repo)

## Local Setup

1. `git clone <this-repo> && cd studiospace-client`
2. `npm install`
3. Copy `.env.example` to `.env.local` and fill in every value (MongoDB URI, secrets, Google OAuth, imgbb key).
   `JWT_SECRET` **must be identical** to the server's `JWT_SECRET`.
4. Start the server repo first (`npm run dev` → http://localhost:5000), then run `npm run dev` here → http://localhost:3000
5. Optional demo data: run `npm run seed` inside the server repo.

## Examiner Test Credentials

| Role | Email | Password |
| --- | --- | --- |
| Examiner | `examiner@studiospace.com` | `Examiner123` |

*(এই ইউজারটি deploy করার পর live site থেকে নিজে Register করে বানিয়ে নিন, তারপর README তে বসান।)*

## Routes

`/` · `/studios` · `/studios/[id]` · `/how-it-works` · `/about` · `/login` · `/register` · private: `/dashboard` `/add-studio` `/my-listings` `/studios/edit/[id]` `/my-bookings` `/wishlist`
