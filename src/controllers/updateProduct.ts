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