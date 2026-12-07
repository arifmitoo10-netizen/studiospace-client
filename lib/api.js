// fetch helper for the Express API (proxied through /server/* so cookies stay first-party)
export async function api(path, options = {}) {
  const { body, headers, ...rest } = options;
  const res = await fetch(`/server/api${path}`, {
    credentials: "include",
    headers: { "Content-Type": "application/json", ...headers },
    ...rest,
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.message || "Something went wrong. Please try again.");
    err.status = res.status;
    throw err;
  }
  return data;
}

// imgbb image upload -> returns hosted image URL
export async function uploadImage(file) {
  const key = process.env.NEXT_PUBLIC_IMGBB_KEY;
  if (!key) throw new Error("Image upload is not configured. Paste an image URL instead.");
  const fd = new FormData();
  fd.append("image", file);
  const res = await fetch(`https://api.imgbb.com/1/upload?key=${key}`, { method: "POST", body: fd });
  const data = await res.json();
  if (!data.success) throw new Error("Image upload failed. Please try again.");
  return data.data.display_url;
}
