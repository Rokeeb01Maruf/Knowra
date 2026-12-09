import express from "express"
import dontenv from "dotenv"
import type{Request, Response} from "express"
import authRouter from "./routes/auth.routes.js"
import cors from "cors"
import redis from "../config/redis.js"

dontenv.config()
const app = express()

// app.use(cors({
//     origin : process.env.FRONTEND,
//     credentials : true
// }))

app.use(express.json())

await redis.connect()

app.get("/", (req:Request, res:Response)=>{
    res.send("server working").status(200)
})

app.use("/api/v1/auth", authRouter)

const PORT = process.env.PORT

app.listen(PORT, ()=>{
    console.log(`sever is working on http://127.0.0.1:${PORT}`)
})

export default app