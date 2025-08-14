import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// routes
import productRoutes from "./routes/products.routes";
app.use("/api/products", productRoutes);
import integrationRoutes from "./routes/integrations.routes";
app.use("/api/integrations", integrationRoutes);
import webhooksRoutes from "./routes/webhooks.routes";
app.use("/webhooks", webhooksRoutes);

export default app;
