import express from 'express';

const adminRouter = express.Router();

//-----Test Route-----//
adminRouter.get("/api/admin", (req, res) => {
  res.send("Hello");
});

export default adminRouter;