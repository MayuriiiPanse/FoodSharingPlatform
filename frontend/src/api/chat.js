import { api } from "./client";
export const getChatByFood = (foodId, token) => api(`/api/chat/by-food/${foodId}`, { token });
