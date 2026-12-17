import express from "express";
import { 
    getAllProducts, getOneProduct,
     filterProductByCategory, addProduct,
      deleteProduct 
    } from "../controllers/productcontroller.js"
    const route = express.Router();

    route.get("/all-products", getAllProducts)
    route.get("/:id", getOneProduct)
    route.get("/products", filterProductByCategory)
    route.post("/add", addProduct)
    route.put("/update", updateProduct)
    route.delete("/delete", deleteProduct)