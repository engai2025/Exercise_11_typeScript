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