import express from 'express'
import Redis from 'ioredis'

const app = express();
app.use(express.json())
const redis = new Redis("redis://localhost:6379");

// String formet
app.post('/user/:id/json', async(req, res)=>{
       await redis.set(`user:${req.params.id}:json`, JSON.stringify(req.body))
       res.json({ savedAs : "json" })
})

app.get('/user/:id/json', async (req, res)=>{

    const raw = await redis.get(`user:${req.params.id}:json`)

    res.json({ user : raw ? JSON.parse(raw) : null })
})

app.post('/user/:id/hash', async(req, res)=>{

    await redis.hset(`user:${req.params.id}:hash`, req.body)
    console.log(req.body);
    
    res.json({ savedAs : "hash "})
})

app.get('/user/:id/singleField', async(req, res)=>{

    const singleField = await redis.hget(`user:${req.params.id}:hash`, "name")
    res.json({ phone : singleField})
})

app.delete('/user/:id/delSingleField', async(req, res)=>{

    await redis.hdel(`user:${req.params.id}:hash`, "email")
    res.json({ message : "Deleted successfully!"})
})

app.get('/user/:id/hash', async (req, res)=>{

    const user = await redis.hgetall(`user:${req.params.id}:hash`) // getting entire object
    res.json({ user })
})


app.listen(3000, ()=>{
    console.log("Server is runing on http://localhost:3000")
})