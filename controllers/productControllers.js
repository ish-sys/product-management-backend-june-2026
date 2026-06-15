const product=require('../models/productModel')

exports.getAllProducts=async(req,res)=>{
  try{
    const allProducts=await product.find()
    res.status(200).json({Message:"AllProducts",allProducts})
  }catch(err){
    res.status(500).json({Message:"Server Error",err})
  }
}

exports.getAProduct=async(req,res)=>{
  const {id}=req.params
  try{
    const aProduct=await product.findOne({id})
    res.status(200).json({Message:"Found One",aProduct})
  }catch(err){
    res.status(500).json({Message:"Server Error",err})
  }
}

exports.addAProduct=async(req,res)=>{
  try{
    const aProduct=await product.create(req.body)
    res.status(201).json({Message:"Made One",aProduct})
  }catch(err){
    res.status(500).json({Message:"Server Error",err})
  }
}


exports.delAProduct=async(req,res)=>{
  const {id}= req.params
  try{
    const aProduct=await product.findByIdAndDelete(id)
    res.status(200).json({Message:"Deleted One",aProduct})
  }catch(err){
    res.status(500).json({Message:"Server Error",err})
  }
}


exports.updateAProduct=async(req,res)=>{
  const {id}=req.params
  try{
    const aProduct=await product.findByIdAndUpdate(id,req.body,{new:true})
    res.status(200).json({Message:"Made One",aProduct})
  }catch(err){
    res.status(500).json({Message:"Server Error",err})
  }
}