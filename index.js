require('dotenv').config()
const express=require('express')
const server=express()
require('./config/productConfig')
const router=require('./routes/productRoute')
server.use(express.json())
server.use(router)

server.get('/',(req,res)=>{
  res.send("Hello mate, this is the home page")
})
server.listen(process.env.Port,()=>{
  console.log("The server is running successfully on port",process.env.Port)
})