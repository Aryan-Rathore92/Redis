import express from 'express'
import Redis from 'ioredis'

const app = express();

const redis = new Redis("redis://localhost:6379")

app.listen(3000, ()=>{
    console.log("Server is runing on http://localhost:3000")
})