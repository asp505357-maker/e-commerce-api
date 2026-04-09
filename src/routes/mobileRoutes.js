import express from 'express';

const mobileRouter = express.Router();

//-----Test Route-----//
mobileRouter.get("/api/mobile", (req, res) => {
  res.send("Hello, I am Mobile app route");
});
export default mobileRouter;