import { io } from "socket.io-client";
const url = import.meta.env.VITE_SOCKET_ORIGIN || "http://localhost:3000";
let socket;
export const getSocket = (userId) => {
  if (!socket) socket = io(url, { transports: ["websocket"], auth: { userId } });
  return socket;
};
export const closeSocket = () => { if (socket) { socket.disconnect(); socket = null; } };
