const { products } = require("../data/products");

// Lista todos os produtos
const getProducts = (req, res) => {
    res.json(products);
};

// Detalhes de um produto específico
const getProductById = (req, res) => {
    const product = products.find(p => p.id === parseInt(req.params.id));
    if (!product) {
        return res.status(404).json({ message: "Produto não encontrado" });
    }
    res.json(product);
};

module.exports = { getProducts, getProductById };