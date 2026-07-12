import "dotenv/config"
import express from "express"
import {createServer} from "http"
import  {Server} from "socket.io"
import {YSocketIO} from "y-socket.io/dist/server"
import path from "path"

const app = express()

app.use(express.static("public")) //public folder ke andar jo rehga wo backend bhi usko use krpaega
app.use(express.json()) // for parsing application/json

const httpServer=createServer(app)

const io = new Server(httpServer,{
    cors:{
        origin:"*",
        methods:["GET","POST"]
    }
})

const ySocketIO= new YSocketIO(io)

ySocketIO.initialize()

// Track global online users
const globalOnlineUsers = new Map();

io.on("connection", (socket) => {
  socket.on("user:join-lobby", (userData) => {
    globalOnlineUsers.set(socket.id, {
      id: socket.id,
      name: userData.name,
      email: userData.email,
      roomId: userData.roomId || "lobby",
      joinedAt: new Date()
    });
    io.emit("global:users-update", Array.from(globalOnlineUsers.values()));
  });

  socket.on("user:leave-lobby", () => {
    globalOnlineUsers.delete(socket.id);
    io.emit("global:users-update", Array.from(globalOnlineUsers.values()));
  });

  socket.on("disconnect", () => {
    globalOnlineUsers.delete(socket.id);
    io.emit("global:users-update", Array.from(globalOnlineUsers.values()));
  });
});

// --- API Routes ---
app.get("/api/users/online", (req, res) => {
  res.status(200).json({
    success: true,
    users: Array.from(globalOnlineUsers.values())
  });
});

app.get("/health",(req,res)=>{
     res.status(200).json({
        success:true,
        message:"health ok"
    })
})

app.get(/^\/(?!api\/|socket\.io\/|health$).*/, (req, res) => {
  res.sendFile(path.join(process.cwd(), "public", "index.html"));
});

const PORT = process.env.PORT || 3000;
httpServer.listen(PORT, () => {
    console.log(`SERVER IS RUNNING ON PORT ${PORT}`);
});

const shutdown = () => {
  console.log("SIGTERM/SIGINT received. Closing HTTP server gracefully...");
  httpServer.close(() => {
    console.log("HTTP server closed. Exiting process.");
    process.exit(0);
  });
};
process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);
