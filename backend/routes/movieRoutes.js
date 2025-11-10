import express from "express";
import { uploadMovie, getMovies } from "../controllers/movieController.js";
import upload from "../config/multer.js";

const router = express.Router();

router.post("/upload", upload.single("poster"), uploadMovie);
router.get("/all", getMovies);

export default router;
