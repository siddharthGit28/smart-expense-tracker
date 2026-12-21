const API_BASE_URL = (import.meta.env.VITE_API_URL || "http://localhost:5000/api").replace(
  /\/$/,
  "",
);

async function request(path, options = {}) {
  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      headers: {
        ...(options.body ? { "Content-Type": "application/json" } : {}),
        ...options.headers,
      },
    });
  } catch {
    throw new Error("Unable to reach the server. Check your connection and try again.");
  }

  if (!response.ok) {
    let message = `Request failed (${response.status})`;
    try {
      const body = await response.json();
      if (body.error) message = body.error;
    } catch {
      // Use the status-based message when the server does not return JSON.
    }
    throw new Error(message);
  }

  if (response.status === 204) return null;
  return response.json();
}

export const expensesApi = {
  list: () => request("/expenses"),
  create: (expense) =>
    request("/expenses", { method: "POST", body: JSON.stringify(expense) }),
  update: (id, expense) =>
    request(`/expenses/${encodeURIComponent(id)}`, {
      method: "PUT",
      body: JSON.stringify(expense),
    }),
  remove: (id) =>
    request(`/expenses/${encodeURIComponent(id)}`, { method: "DELETE" }),
};
