import { createClient } from 'redis';

const redis = createClient({
    url : process.env.REDIS_URL || "redis://localhost:6379"
})

redis.on("error", (error)=>{
    console.log("redis_error", error)
})

export default redis