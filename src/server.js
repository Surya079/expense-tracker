import express from "express";
import dotenv from "dotenv";
import { initDB } from "./config/db.js";
import rateLimiter from "./middleware/rateLimiter.js";
import transactionRoute from "./route/transactionRoute.js";

dotenv.config();
const app = express();
const port = process.env.PORT || 5001;

// middleware
app.use(express.json());
app.use(rateLimiter);

// middleware simple example
app.use((req, res, next) => {
  console.log("Hey we hit a req, the method is ", req.method);
  next();
});

app.use("/api/transactions", transactionRoute);

initDB().then(() => {
  app.listen(port, () => {
    console.log(`Server is running on: ${port}`);
  });
});
