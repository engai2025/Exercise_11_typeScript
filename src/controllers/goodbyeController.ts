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