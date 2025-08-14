import { Request, Response } from "express";
import { productsService } from "../services/products.service";

export const getProducts = async (_req: Request, res: Response) => {
  const data = await productsService.getAll();
  res.json(data);
};

export const createProduct = async (req: Request, res: Response) => {
  const product = await productsService.create(req.body);
  res.status(201).json(product);
};
