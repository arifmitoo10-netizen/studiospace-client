"use client";
import Link from "next/link";
import toast from "react-hot-toast";
import { FaXTwitter, FaInstagram, FaFacebookF, FaLinkedinIn } from "react-icons/fa6";
import { Logo } from "./Navbar";
import { CATEGORY_CARDS } from "@/lib/constants";

export default function Footer() {
  const subscribe = (e) => {
    e.preventDefault();
    const email = new FormData(e.target).get("email");
    if (!email) return toast.error("Please enter your email address");
    toast.success("Thanks! You're on the StudioSpace list.");
    e.target.reset();
  };

  return (
    <footer className="mt-10 border-t border-base-300 bg-base-200">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo />
          <p className="mt-4 text-sm leading-relaxed opacity-75">
            Our mission is to put every creator in the right room: affordable, verified studios that anyone can book by the hour.
          </p>
          <div className="mt-5 flex gap-3">
            {[
              { Icon: FaXTwitter, label: "X" },
              { Icon: FaInstagram, label: "Instagram" },
              { Icon: FaFacebookF, label: "Facebook" },
              { Icon: FaLinkedinIn, label: "LinkedIn" },
            ].map(({ Icon, label }) => (
              <a key={label} href="#" aria-label={label} className="btn btn-circle btn-sm btn-outline">
                <Icon />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="mb-4 font-bold">Quick Links</h4>
          <ul className="space-y-2 text-sm opacity-80">
            <li><Link href="/" className="hover:text-primary">Home</Link></li>
            <li><Link href="/studios" className="hover:text-primary">Explore Studios</Link></li>
            <li><Link href="/how-it-works" className="hover:text-primary">How It Works</Link></li>
            <li><Link href="/about" className="hover:text-primary">About Us</Link></li>
            <li><Link href="/add-studio" className="hover:text-primary">Host Your Space</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-bold">Popular Categories</h4>
          <ul className="space-y-2 text-sm opacity-80">
            {CATEGORY_CARDS.map((c) => (
              <li key={c.value}>
                <Link href={`/studios?category=${encodeURIComponent(c.value)}`} className="hover:text-primary">
                  {c.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-bold">Newsletter</h4>
          <p className="mb-3 text-sm opacity-75">New studios and creator tips, once a month.</p>
          <form onSubmit={subscribe} className="join w-full">
            <input name="email" type="email" placeholder="you@email.com" className="input join-item w-full" />
            <button className="btn btn-primary join-item">Join</button>
          </form>
        </div>
      </div>
      <div className="border-t border-base-300 py-5 text-center text-xs opacity-70">
        © 2026 StudioSpace. All rights reserved. · By using this site you agree to our Terms of Service and Privacy Policy.
      </div>
    </footer>
  );
}
