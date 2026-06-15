const mongoose=require('mongoose')
mongoose.connect(process.env.connectionString).then(()=>{
  console.log("MongoDB is connected to the server")
}).catch(err=>{
  console.log("MongoDB connection error",err)
})