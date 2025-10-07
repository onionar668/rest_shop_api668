import express from "express";
import { deleteUser, signinUser, signupUser } from "../controllers/userController.js";

const router = express.Router();

router.post("/signup", signupUser);

router.post('/signin', signinUser)

router.delete('/:id', deleteUser)

export default router;
