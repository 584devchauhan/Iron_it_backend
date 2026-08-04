import { Server } from "socket.io";

let io;

export const onlineUsers = new Map();
export const onlineDeliveryBoys = new Map();

export const initSocket = (server) => {
  io = new Server(server, {
    cors: {
      origin: ["http://localhost:5173", "http://localhost:5174"],
      credentials: true,
    },
  });

  io.on("connection", (socket) => {
    console.log(" Socket Connected:", socket.id);

    // Register User
    socket.on("registerUser", (userId) => {
      onlineUsers.set(userId, socket.id);
      console.log(`User Online: ${userId} with socket ${socket.id}`);
    });

    // Register Delivery Boy
    socket.on("registerDeliveryBoy", (deliveryId) => {
      onlineDeliveryBoys.set(deliveryId, socket.id);
      console.log(`Delivery Boy Online: ${deliveryId} with socket ${socket.id}`);
    });

    socket.on("disconnect", () => {
      console.log(" Socket Disconnected:", socket.id);
      // Remove from maps
      for (const [key, value] of onlineUsers.entries()) {
        if (value === socket.id) {
          onlineUsers.delete(key);
          console.log(`User Offline: ${key}`);
          break;
        }
      }
      for (const [key, value] of onlineDeliveryBoys.entries()) {
        if (value === socket.id) {
          onlineDeliveryBoys.delete(key);
          console.log(`Delivery Boy Offline: ${key}`);
          break;
        }
      }
    });
  });

  return io;
};

export const getIO = () => io;

export const emitToUser = (userId, event, data) => {
  const socketId = onlineUsers.get(userId.toString());
  if (socketId && io) {
    io.to(socketId).emit(event, data);
  }
};

export const emitToDeliveryBoy = (deliveryId, event, data) => {
  const socketId = onlineDeliveryBoys.get(deliveryId.toString());
  if (socketId && io) {
    io.to(socketId).emit(event, data);
  }
};
