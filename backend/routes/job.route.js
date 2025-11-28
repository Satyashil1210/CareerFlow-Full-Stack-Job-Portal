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
router.get("/", getAllJobs);        // 👉 GET /api/v1/job
router.get("/get", getAllJobs);     // 👉 agar kahin /get use ho raha ho to bhi chalega

// single job
router.get("/get/:id", getJobById); // 👉 /api/v1/job/get/:id
router.get("/:id", getJobById);     // 👉 /api/v1/job/:id (agar aise call kar rahe ho to)

// admin jobs (dashboard)
router.get(
  "/getadminjobs",
  isAuthenticated,
  getAdminJobs
); // /api/v1/job/getadminjobs

export default router;
