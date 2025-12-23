import express from "express";
import { authMiddleware } from "../middleware/auth.js";
import {
  createNews,
  deleteNews,
  getNews,
  updateNews,
  getSingleNews,
} from "../controller/news.controller.js";
import upload from "../config/multer.js";
const newsRoutes = express.Router();

newsRoutes.post("/create", upload.single("file"), authMiddleware, createNews);
newsRoutes.get("/", authMiddleware, getNews);
newsRoutes.get("/details/:slug", authMiddleware, getSingleNews);
newsRoutes.put(
  "/update/:id",
  upload.single("file"),
  authMiddleware,
  updateNews
);
newsRoutes.delete("/delete/:id", authMiddleware, deleteNews);

export default newsRoutes;
