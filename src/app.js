import express from "express";
import cors from "cors";
import morgan from "morgan";
import webRouter from "./routes/webRoutes.js";
import mobileRouter from "./routes/mobileRoutes.js";
import adminRouter from "./routes/adminRoutes.js";


const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));


//-----Test Route-----//
app.get("/", (req, res) => {
  res.send("Hello, I am Backend Developer and I am live now");
});

// All Routes

app.use("/api/web", webRouter);
app.use("/api/mobile", mobileRouter);
app.use("/api/admin", adminRouter);


export default app;