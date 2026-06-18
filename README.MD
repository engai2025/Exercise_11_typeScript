 
## TypeScript Exercise 12
 
  
  ## Developer Name: Eng Abdirahman Ai
  
  ***
  
  ## Group A
  
  ***
  
  [GitHub Link](https://github.com/engai2025/Exercise_12_typeScript)
  
  ***
  ## Code
  ## index.ts 
  ***
  ```typeScript
 
  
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
 


  ```
  ***
 
## getProducts.ts
  ***
  ```typeScript

 

 import { Request, Response } from "express";
import { ProductQuery } from "../types/ProductQuery";

export const getProducts = (
  req: Request<{}, {}, {}, ProductQuery>,
  res: Response
): void => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;

  res.status(200).json({
    message: `Page ${page} with ${limit} items`
  });
};

```
***

  ## loginUser.ts
  ***
  ```typeScript
  
  import { Request, Response } from "express";
import { LoginBody } from "../types/LoginBody";

export const loginUser = (
  req: Request<{}, {}, LoginBody>,
  res: Response
): void => {
  const { email, password } = req.body;

  if (!email || !password) {
    res.status(400).json({
      message: "Email and Password are required"
    });
    return;
  }

  res.status(200).json({
    message: "Login Successful",
    email
  });
};
```
***

   ## updateProduct.ts
  ***
  ```typeScript 
   import { Request, Response } from "express";

import { ProductParams } from "../types/ProductParams";
import { UpdateProductBody } from "../types/UpdateProductBody";

export const updateProduct = (
  req: Request<ProductParams, {}, UpdateProductBody>,
  res: Response
): void => {
  const { id } = req.params;
  const { name, price } = req.body;

  res.status(200).json({
    productId: id,
    name,
    price
  });
};

```
  ***

## Output 1
  
  ***
 
  ![Output The Code](/src/output1.png)


  ## Output 2
  
  ***
  ![Output The Code](/src/output2.png)


  ## Output 3
  
  ***

  ![Output The Code](/src/output3.png)


 
 
   
 
  ***




  
  ***
  
  ## Programming Language Used
  
  ***
  
  | Programming Language | Framework | Database |
  |:--------------------|:----------|:---------|
  |  TypeScript |         Express  |       0 |
  
  ***
  
  ## Task
  
  - [x] Done
  
  





 