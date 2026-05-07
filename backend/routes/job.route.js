// backend/routes/job.route.js

import express from "express";
import isAuthenticated from "../middlewares/isAuthenticated.js";

import {
  postJob,
  getAllJobs,
  getJobById,
  getAdminJobs,
} from "../controllers/job.controller.js";

const router = express.Router();

// admin post job
router.post("/post", isAuthenticated, postJob);

// student + home + browse : all jobs
router.get("/", getAllJobs);        
router.get("/get", getAllJobs);

// admin jobs (IMPORTANT: dynamic route se pehle)
router.get(
  "/getadminjobs",
  isAuthenticated,
  getAdminJobs
);

// single job
router.get("/get/:id", getJobById);
router.get("/:id", getJobById);

export default router;