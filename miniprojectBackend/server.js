import express from 'express'
import connectDB from './config/db.js'
import userRoutes from "./routes/userRoutes.js";
import cors from "cors";
import financialRoutes from "./routes/financialRoutes.js";
import assetRoutes from "./routes/assetRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";
const app = express()
const port = 3000

app.use(express.json());

connectDB();

app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));

app.use("/api/users", userRoutes);
app.use("/api/financial", financialRoutes);
app.use("/api/assets", assetRoutes);
app.use("/api/ai", aiRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
