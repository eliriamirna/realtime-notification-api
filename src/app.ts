import express from "express";
import cors from "cors";
import { createServer } from "http";
import { Server } from "socket.io";
import notificationRoutes from "./routes/notification";
import { startConsumer } from "./services/messageConsumer";
import { initializeSocket } from "./services/socketService";

const app = express();
const server = createServer(app);
const io = new Server(server, {
  cors: {
    origin: "http://localhost:4200",
    methods: ["GET", "POST"],
  },
});

const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use("/api", notificationRoutes);

initializeSocket(io);

startConsumer().catch((error) => {
  console.error("Erro ao iniciar consumidor:", error);
});

server.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
