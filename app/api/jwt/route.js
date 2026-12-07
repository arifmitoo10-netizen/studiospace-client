import { headers } from "next/headers";
import jwt from "jsonwebtoken";
import { auth } from "@/lib/auth";

export const dynamic = "force-dynamic";

// BetterAuth session -> short-lived JWT. Express এই token verify করে HTTPOnly cookie সেট করে।
export async function GET() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session?.user) return Response.json({ message: "Unauthorized" }, { status: 401 });
  const token = jwt.sign(
    { email: session.user.email, name: session.user.name, purpose: "exchange" },
    process.env.JWT_SECRET,
    { expiresIn: "2m" }
  );
  return Response.json({ token });
}
