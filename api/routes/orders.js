import express from "express";
import checkAuth from "../../middleware/ check_auth.js";
import { allOrders, createOrder, deleteOrder, getOrderId } from "../controllers/ordersController.js";

const router = express.Router();

router.get('/',checkAuth, allOrders)
router.post('/', checkAuth, createOrder);
router.get('/:id', checkAuth, getOrderId)
router.delete('/:id', checkAuth, deleteOrder)

export default router;
