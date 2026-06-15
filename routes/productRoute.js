const express=require('express')
const productControllers=require('../controllers/productControllers')

const router=express.Router()

router.get('/api/products',productControllers.getAllProducts)
router.get('/api/products/:id',productControllers.getAProduct)
router.post('/api/products',productControllers.addAProduct)
router.put('/api/products/:id',productControllers.updateAProduct)
router.delete('/api/products/:id',productControllers.delAProduct)

module.exports=router