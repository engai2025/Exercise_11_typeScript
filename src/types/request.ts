import { Request } from "express";

export interface GoodbyeRequest extends Request {
  query: {
    name?: string;
  };
}