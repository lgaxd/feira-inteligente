const express = require("express");
const productRoutes = require("./routes/productRoutes");
const dotenv = require("dotenv");
const { paginaPrincipal } = require("./controllers/controller");
const cors = require("cors");
const path = require("path");

const app = express();

app.use(cors({
    origin: "http://localhost:5173", // Libera só o frontend local
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type"]
}));

app.use(express.json());

app.use("/produtos", productRoutes);
app.get("/", paginaPrincipal);
app.use("/images", express.static(path.join(__dirname, "images")));

const PORT = dotenv.config().parsed.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));