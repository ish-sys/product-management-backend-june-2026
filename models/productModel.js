const mongoose=require('mongoose')

const productSchema=mongoose.Schema({
  title: String,
  description: String,
  price: Number,
  id:Number
})

const product=mongoose.model('product',productSchema)
module.exports=product