import express from "express";
import dotenv from "dotenv";
import { DBconnection } from "./database/db.js";
import userRoute from "./routes/user.route.js";
import cors from "cors";
const app = express();

dotenv.config();
const PORT = process.env.PORT;
app.use(express.json());
app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

app.use("/api/v1/user", userRoute);

app.get("/", (req, res) => {
  res.send("server is successfully running");
});
app.listen(PORT, () => {
  DBconnection();
  console.log(`server is running at http://localhost:${PORT}`);
});
