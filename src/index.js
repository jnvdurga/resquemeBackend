import express from "express";
import dotenv from "dotenv" ;
import cors from "cors";
import connectdb from "./config/db.js"
import authRoutes from "./routes/AuthRoutes.js"
const PORT = process.env.PORT || 3000;
dotenv.config();
const app = express();

app.use(express.json());

connectdb()

app.use("/api/resque/auth",authRoutes)

app.get("/",(req,res)=>{
    res.send("Resque Backend is running")
});

app.listen(PORT, () => {
  console.log(`Resque Backend is running on port ${PORT}`);
});

