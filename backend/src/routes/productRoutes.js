const express = require("express");
const router = express.Router();
const { getProducts } = require("../controllers/productController");

// Rota para listar todos os produtos
router.get("/", getProducts);

module.exports = router;