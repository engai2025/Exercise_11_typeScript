 
## TypeScript Exercise 11
 
  
  ## Developer Name: Eng Abdirahman Ai
  
  ***
  
  ## Group A
  
  ***
  
  [GitHub Link](https://github.com/engai2025/Exercise_11_typeScript)
  
  ***
  ## Code
  ## index.ts 
  ***
  ```typeScript
 
  
 import express from "express";
import goodbyeRoutes from "./routes/goodbyeRoutes";

const app = express();

app.use(express.json());

app.use("/", goodbyeRoutes);

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
 


  ```
  ***
 
## goodbyRoute.ts
  ***
  ```typeScript

 

 import { Router } from "express";
import { sayGoodbye } from "../controllers/goodbyeController";

const router = Router();

router.get("/goodbye", sayGoodbye);

export default router;

```
***

  ## goodbyeController.ts.ts
  ***
  ```typeScript
  
import { Response } from "express";
import { GoodbyeRequest } from "../types/request";

export const sayGoodbye = (
  req: GoodbyeRequest,
  res: Response
): void => {
  const { name } = req.query;

  if (!name || typeof name !== "string") {
    res.status(400).json({
      error: "name query parameter is required and must be a string",
    });
    return;
  }

  res.status(200).json({
    farewell: `Goodbye, ${name}`,
  });
};

```
  ***

## Output 1
  
  ***
 
  ![Output The Code](src/last.png)

 

 
 
   
 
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
  
  





 