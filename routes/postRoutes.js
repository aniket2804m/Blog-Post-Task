import express from "express";

import {
  createPost,
  deletePost,
  exportCSV,
  getPosts,
  getSinglePost,
  searchPosts,
  updatePost,
} from "../controllers/postController.js";

const router = express.Router();

router.post("/", createPost);

router.get("/", getPosts);

router.get("/search", searchPosts);

router.get("/export/csv", exportCSV);

router.get("/:id", getSinglePost);

router.put("/:id", updatePost);

router.delete("/:id", deletePost);

export default router;