import express from "express";
import cors from "cors";
import walletRoutes from "./routes/walletRoutes";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", walletRoutes);

app.listen(5000, () => {
  console.log("server running on port 5000");
});
