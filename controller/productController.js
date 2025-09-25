import prisma from '../libs/prisma.js'

// CREATE
export const createProduct = async (req, res) => {
  const { product_name, product_type, price, unit } = req.body
  const product = await prisma.product.create({
    data: { product_name, product_type, price, unit }
  })
  res.json(product)
}

// READ ALL
export const getProducts = async (req, res) => {
  const products = await prisma.product.findMany()
  res.json(products)
}

// READ BY ID
export const getProductById = async (req, res) => {
  const { id } = req.params
  const product = await prisma.product.findUnique({
    where: { id: Number(id) }
  })
  res.json(product)
}

// UPDATE
export const updateProduct = async (req, res) => {
  const { id } = req.params
  const { product_name, product_type, price, unit } = req.body
  const product = await prisma.product.update({
    where: { id: Number(id) },
    data: { product_name, product_type, price, unit }
  })
  res.json(product)
}

// DELETE
export const deleteProduct = async (req, res) => {
  const { id } = req.params
  await prisma.product.delete({
    where: { id: Number(id) }
  })
  res.json({ message: 'Product deleted' })
}
