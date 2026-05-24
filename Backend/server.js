import express from "express"
import {createServer} from "http"
import  {Server} from "socket.io"
import {YSocketIO} from "y-socket.io/dist/server"

const app = express()

app.use(express.static("public")) //public folder ke andar jo rehga wo backend bhi usko use krpaega

const httpServer=createServer(app)

const io = new Server(httpServer,{
    cors:{
        origin:"*",
        methods:["GET","POST"]
    }
})

const ySocketIO= new YSocketIO(io)

ySocketIO.initialize()



app.get("/health",(req,res)=>{
     res.status(200).json({
        success:true,
        message:"health ok"
    })
})

httpServer.listen(3000,()=>{
    console.log("SERVER IS RUNNING ON PORT 3000");
    
})

