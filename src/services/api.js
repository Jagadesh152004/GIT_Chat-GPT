const API_BASE = (import.meta.env.VITE_API_URL || "http://localhost:5000").replace(/\/$/, "");

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, options);
  let data = null;

  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    const errorMessage =
      data?.error || data?.message || data?.reply || `Request failed with status ${response.status}`;
    throw new Error(errorMessage);
  }

  return data;
}

export const apiService = {
  // Chat & History
  getConversations: () => request("/api/conversations"),

  getConversationById: (id) => request(`/api/conversations/${id}`),

  deleteConversation: (id) =>
    request(`/api/conversations/${id}`, {
      method: "DELETE",
    }),

  sendChatMessage: ({ message, level = 3, conversationId = null }) =>
    request("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message, level, conversationId }),
    }),

  uploadScreenshot: ({ file, level = 1, prompt = "", conversationId = null }) => {
    const formData = new FormData();
    formData.append("screenshot", file);
    formData.append("level", String(level));
    if (prompt.trim()) formData.append("prompt", prompt.trim());
    if (conversationId) formData.append("conversationId", conversationId);

    return request("/api/upload-screenshot", {
      method: "POST",
      body: formData,
    });
  },

  // Secure API Configuration (Never stores secrets in browser storage)
  getConfigStatus: () => request("/api/config"),

  testConnections: (payload) =>
    request("/api/config/test", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }),

  saveConfiguration: (payload) =>
    request("/api/config", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }),
};