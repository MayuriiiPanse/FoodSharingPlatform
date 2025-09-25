import { api } from "./client";
export const listFoods = () => api("/api/foods");
export const getFood = (id) => api(`/api/foods/${id}`);
export const postFood = (formData, token) => api("/api/foods/post", { method:"POST", body:formData, token });
export const addFoodAdmin = (formData, token) => api("/api/foods/add", { method:"POST", body:formData, token });
export const updateFood = (id, formData, token) => api(`/api/foods/${id}`, { method:"PUT", body:formData, token });
export const deleteFood = (id, token) => api(`/api/foods/${id}`, { method:"DELETE", token });
export const acceptDonation = (id, token) => api(`/api/foods/${id}/accept`, { method:"POST", token });
