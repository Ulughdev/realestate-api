import { Server as HttpServer } from "http";
import { Server, Socket } from "socket.io";
import jwt from "jsonwebtoken";
import { JwtPayload } from "../libs/types";

let io: Server;

export const initSocket = (httpServer: HttpServer): Server => {
  io = new Server(httpServer, {
    cors: { origin: process.env.CLIENT_URL || "*", methods: ["GET", "POST"] },
  });

  io.use((socket: Socket, next) => {
    const token = socket.handshake.auth?.token;
    if (!token) return next(new Error("Token mavjud emas"));
    try {
      socket.data.user = jwt.verify(
        token,
        process.env.JWT_SECRET as string,
      ) as JwtPayload;
      next();
    } catch {
      next(new Error("Token yaroqsiz"));
    }
  });

  io.on("connection", (socket: Socket) => {
    const user: JwtPayload = socket.data.user;
    console.log(`🔌 Ulandi: ${user.memberNick}`);

    socket.on("join", () => socket.join(`user:${user.id}`));
    socket.on("admin:join", () => socket.join("admin"));
    socket.on("disconnect", () => console.log(`❌ Uzildi: ${user.memberNick}`));
  });

  return io;
};

export const emitPropertyLiked = (userId: string, data: object) =>
  io.to(`user:${userId}`).emit("property:liked", data);
export const emitPropertyViewed = (userId: string, data: object) =>
  io.to(`user:${userId}`).emit("property:viewed", data);
export const emitNewProperty = (data: object) =>
  io.to("admin").emit("admin:new_property", data);

export const getIO = (): Server => {
  if (!io) throw new Error("Socket.io ishga tushurilmagan!");
  return io;
};
