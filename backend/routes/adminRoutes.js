import express from "express";
import { adminLogin, getUsers } from "../controllers/adminController.js";

const router = express.Router();

router.post("/adminlogin",adminLogin);
// router.get("/getAllBookings",getAllBookings);
router.get("/getUsers",getUsers);

export default router;
