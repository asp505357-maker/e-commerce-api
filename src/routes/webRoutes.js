import express from 'express';
import { loginUser, registerUser } from '../controller/web/authController.js';

const webRouter = express.Router(); 

//-----Test Route-----//

// webRouter.get("/api/web", (req, res) => {
//   res.send("hey, i am web route");
// });

webRouter.post('/auth/registeruser',registerUser);

webRouter.post('/auth/loginuser', loginUser)

export default webRouter;

