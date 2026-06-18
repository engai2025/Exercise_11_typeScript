import express from "express";

import { loginUser } from "./controllers/loginUser";
import { getProducts } from "./controllers/getProducts";
import { updateProduct } from "./controllers/updateProduct";

const app = express();

app.use(express.json());

 
app.post("/login", loginUser);

 
app.get("/products", getProducts);
 
app.put("/products/:id", updateProduct);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});