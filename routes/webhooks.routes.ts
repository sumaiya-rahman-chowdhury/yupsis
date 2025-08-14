import { Router } from "express";
const r = Router();

// Shopify order create webhook
r.post("/shopify/orders/create", async (req, res) => {
  const order = req.body;
  res.sendStatus(200);
});

export default r;
