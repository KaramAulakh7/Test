import { io, Socket } from "socket.io-client";
import Constants from "./components/constants/Constants";

let socket: Socket | null = null;

export const connectSocket = (token: string) => {
  if (!token) {
    console.error("No access token available. Cannot connect to socket.");
    return;
  }

  if (socket) {
    if (!socket.connected) {
      socket.connect();
    }
    return;
  }

  if (!socket) {
    socket = io(`${Constants.HOST}${Constants.API_VERSION}socket`, {
      query: {
        token,
      },
      transports: ["websocket"],
      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 2000,
    });

    socket.on("connect", () => {
      console.log("Socket connected:", socket?.id);
    });

    socket.on("disconnect", (reason) => {
      console.log("Socket disconnected:", reason);
    });

    socket.on("connect_error", (err) => {
      console.error("Socket connection error:", err);
    });
  }
};

export const getSocket = () => socket;

export const disconnectSocket = () => {
  if (socket) {
    if (!socket.connected) {
      socket.connect();
    }
    return;
  }
};
