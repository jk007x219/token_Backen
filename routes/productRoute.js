import express from 'express'
import {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct
} from '../controller/productController.js'
import authenticateToken from '../middlewares/auth.js'

const router = express.Router()

router.post('/', authenticateToken, createProduct)
router.get('/', authenticateToken, getProducts)
router.get('/:id', authenticateToken, getProductById)
router.put('/:id', authenticateToken, updateProduct)
router.delete('/:id', authenticateToken, deleteProduct)

export default router