const baseUrl = process.env.NEXT_PUBLIC_API_URL || "https://backend-190m.onrender.com/api";

export const BACKEND_URL = baseUrl.replace(/\/+$/, "").replace(/\/api$/, "");
export const API_URL = BACKEND_URL + "/api";
