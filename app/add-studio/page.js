"use client";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import PrivateRoute from "@/components/PrivateRoute";
import StudioForm from "@/components/StudioForm";
import { api } from "@/lib/api";

export default function AddStudioPage() {
  const router = useRouter();
  return (
    <PrivateRoute>
      <div className="section-wrap max-w-4xl">
        <h1 className="section-title">Add a New Studio</h1>
        <p className="section-sub">Tell creators about your space. You can edit or remove the listing at any time.</p>
        <div className="mt-8">
          <StudioForm
            submitLabel="Publish Studio"
            onSubmit={async (data) => {
              await api("/studios", { method: "POST", body: data });
              toast.success("Your studio is live!");
              router.push("/my-listings");
            }}
          />
        </div>
      </div>
    </PrivateRoute>
  );
}
