const base = import.meta.env.VITE_API_BASE || "http://localhost:3000";

export const api = async (path, { method="GET", body, token, headers } = {}) => {
  const res = await fetch(`${base}${path}`, {
    method,
    headers: {
      ...(body instanceof FormData ? {} : { "Content-Type": "application/json" }),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers
    },
    body: body instanceof FormData ? body : body ? JSON.stringify(body) : undefined
  });
  if (!res.ok) {
    let msg = `Request failed ${res.status}`;
    try {
      const ct = res.headers.get("content-type") || "";
      if (ct.includes("application/json")) {
        const j = await res.json();
        msg = j?.error || j?.message || msg;
      } else {
        const t = await res.text();
        if (t) msg = t;
      }
    } catch {}
    throw new Error(msg);
  }
  return res.json();
};

export const IMG = (rel) => `${base}${rel}`;
