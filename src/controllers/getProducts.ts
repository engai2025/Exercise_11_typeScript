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