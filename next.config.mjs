/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { unoptimized: true },
  // Browser -> /server/* -> Express API. এতে JWT cookie first-party থাকে (cross-site cookie সমস্যা নেই)
  async rewrites() {
    const api = process.env.API_URL || "http://localhost:5000";
    return [{ source: "/server/:path*", destination: `${api}/:path*` }];
  },
};

export default nextConfig;
