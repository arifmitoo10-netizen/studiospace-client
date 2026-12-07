"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import PrivateRoute from "@/components/PrivateRoute";
import StudioForm from "@/components/StudioForm";
import EmptyState from "@/components/EmptyState";
import { Spinner } from "@/components/Loaders";
import { useAuth } from "@/components/AuthProvider";
import { api } from "@/lib/api";

function Editor() {
  const { id } = useParams();
  const router = useRouter();
  const { user } = useAuth();
  const [studio, setStudio] = useState(null);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    api(`/studios/${id}`).then(setStudio).catch(() => setMissing(true));
  }, [id]);

  if (missing) return <div className="section-wrap"><EmptyState title="Studio not found" text="This listing no longer exists." href="/my-listings" cta="Back to My Listings" /></div>;
  if (!studio) return <Spinner label="Loading listing..." />;
  if (studio.ownerEmail !== user.email)
    return <div className="section-wrap"><EmptyState icon="🔒" title="Not your listing" text="You can only edit studios that you host." href="/studios" cta="Explore Studios" /></div>;

  return (
    <div className="section-wrap max-w-4xl">
      <h1 className="section-title">Update Studio</h1>
      <p className="section-sub">Change anything about your listing. Updates go live immediately.</p>
      <div className="mt-8">
        <StudioForm
          initial={studio}
          submitLabel="Save Changes"
          onSubmit={async (data) => {
            await api(`/studios/${id}`, { method: "PUT", body: data });
            toast.success("Studio updated successfully");
            router.push("/my-listings");
          }}
        />
      </div>
    </div>
  );
}

export default function EditStudioPage() {
  return (
    <PrivateRoute>
      <Editor />
    </PrivateRoute>
  );
}
