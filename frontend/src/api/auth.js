import { api } from "./client";
export const signup = (payload) => api("/api/auth/register", { method:"POST", body:payload });
export const login  = (payload) => api("/api/auth/login",    { method:"POST", body:payload });
