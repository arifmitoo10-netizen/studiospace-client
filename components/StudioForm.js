"use client";
import { useState } from "react";
import toast from "react-hot-toast";
import { useAuth } from "./AuthProvider";
import { AMENITIES, CATEGORIES } from "@/lib/constants";
import { uploadImage } from "@/lib/api";

// Shared by Add Studio and Update Studio
export default function StudioForm({ initial = {}, submitLabel, onSubmit }) {
  const { user } = useAuth();
  const [image, setImage] = useState(initial.image || "");
  const [amenities, setAmenities] = useState(initial.amenities || []);
  const [uploading, setUploading] = useState(false);
  const [busy, setBusy] = useState(false);

  const toggle = (a) => setAmenities((list) => (list.includes(a) ? list.filter((x) => x !== a) : [...list, a]));

  const upload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      setImage(await uploadImage(file));
      toast.success("Image uploaded");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setUploading(false);
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    if (!image) return toast.error("Please add a studio image");
    setBusy(true);
    try {
      await onSubmit({
        title: f.get("title"),
        category: f.get("category"),
        hourlyRate: Number(f.get("hourlyRate")),
        deposit: Number(f.get("deposit") || 0),
        capacity: Number(f.get("capacity")),
        location: f.get("location"),
        image,
        gallery: String(f.get("gallery") || "").split(",").map((s) => s.trim()).filter(Boolean),
        amenities,
        overview: f.get("overview"),
        ownerPhoto: user?.image || "",
      });
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} className="grid gap-5 rounded-2xl bg-base-200 p-6 sm:grid-cols-2 sm:p-8">
      <label className="sm:col-span-2">
        <span className="mb-1 block text-sm font-semibold">Studio title</span>
        <input name="title" required defaultValue={initial.title} className="input w-full" placeholder="e.g. Daylight Loft with Cyc Wall" />
      </label>
      <label>
        <span className="mb-1 block text-sm font-semibold">Category</span>
        <select name="category" required defaultValue={initial.category || ""} className="select w-full">
          <option value="" disabled>Select a category</option>
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
      </label>
      <label>
        <span className="mb-1 block text-sm font-semibold">Location / address</span>
        <input name="location" required defaultValue={initial.location} className="input w-full" placeholder="Area, City" />
      </label>
      <label>
        <span className="mb-1 block text-sm font-semibold">Hourly rate ($)</span>
        <input name="hourlyRate" type="number" min="1" step="0.5" required defaultValue={initial.hourlyRate} className="input w-full" />
      </label>
      <label>
        <span className="mb-1 block text-sm font-semibold">Security deposit ($)</span>
        <input name="deposit" type="number" min="0" required defaultValue={initial.deposit ?? 0} className="input w-full" />
      </label>
      <label>
        <span className="mb-1 block text-sm font-semibold">Max capacity (people)</span>
        <input name="capacity" type="number" min="1" required defaultValue={initial.capacity} className="input w-full" />
      </label>
      <label>
        <span className="mb-1 block text-sm font-semibold">Upload image (imgbb)</span>
        <input type="file" accept="image/*" onChange={upload} className="file-input w-full" disabled={uploading} />
      </label>
      <label className="sm:col-span-2">
        <span className="mb-1 block text-sm font-semibold">Image URL {uploading && <span className="loading loading-spinner loading-xs ml-2" />}</span>
        <input value={image} onChange={(e) => setImage(e.target.value)} type="url" required className="input w-full" placeholder="https://..." />
      </label>
      {image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={image} alt="Preview" className="h-48 w-full rounded-xl object-cover sm:col-span-2" />
      )}
      <label className="sm:col-span-2">
        <span className="mb-1 block text-sm font-semibold">Extra gallery image URLs (comma separated, optional)</span>
        <input name="gallery" defaultValue={initial.gallery?.join(", ")} className="input w-full" placeholder="https://..., https://..." />
      </label>
      <div className="sm:col-span-2">
        <span className="mb-2 block text-sm font-semibold">Amenities</span>
        <div className="flex flex-wrap gap-2">
          {AMENITIES.map((a) => (
            <button
              type="button"
              key={a}
              onClick={() => toggle(a)}
              className={`btn btn-sm rounded-full ${amenities.includes(a) ? "btn-primary" : "btn-outline"}`}
            >
              {a}
            </button>
          ))}
        </div>
      </div>
      <label className="sm:col-span-2">
        <span className="mb-1 block text-sm font-semibold">Detailed overview</span>
        <textarea name="overview" required rows={5} defaultValue={initial.overview} className="textarea w-full" placeholder="Describe the space, the gear, house rules and what it is best for." />
      </label>
      <label>
        <span className="mb-1 block text-sm font-semibold">Host name</span>
        <input readOnly value={initial.ownerName || user?.name || ""} className="input w-full opacity-70" />
      </label>
      <label>
        <span className="mb-1 block text-sm font-semibold">Host email</span>
        <input readOnly value={initial.ownerEmail || user?.email || ""} className="input w-full opacity-70" />
      </label>
      <div className="sm:col-span-2">
        <button className="btn-brand btn-lg w-full sm:w-auto" disabled={busy || uploading}>
          {busy ? <span className="loading loading-spinner" /> : submitLabel}
        </button>
      </div>
    </form>
  );
}
