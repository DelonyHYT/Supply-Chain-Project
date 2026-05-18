const API_BASE_URL = "http://localhost:8000/api";

export const api = {
  // Projects
  getProjects: async () => {
    const res = await fetch(`${API_BASE_URL}/projects/`);
    return res.json();
  },
  getProject: async (id: string | number) => {
    const res = await fetch(`${API_BASE_URL}/projects/${id}`);
    return res.json();
  },
  getProjectAnalysis: async (id: string | number) => {
    const res = await fetch(`${API_BASE_URL}/projects/${id}/analysis`);
    return res.json();
  },
  getAIInsights: async (id: string | number) => {
    const res = await fetch(`${API_BASE_URL}/projects/${id}/ai-insights`);
    return res.json();
  },
  createProject: async (data: any) => {
    const res = await fetch(`${API_BASE_URL}/projects/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return res.json();
  },

  // Suppliers & Quotations
  authSupplier: async (token: string) => {
    const res = await fetch(`${API_BASE_URL}/supplier/auth?token=${token}`);
    return res.json();
  },
  submitQuotation: async (data: any) => {
    const res = await fetch(`${API_BASE_URL}/supplier/submit`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return res.json();
  },
};
