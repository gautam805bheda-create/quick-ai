import express from "express";
import { auth } from "../middlewares/auth.js"
import { generateArtical, generateBlogTitle, generateImage, removeImageBackground, removeImageObject, resumeReview } from "../controllers/aiController.js";
import { upload } from "../configs/multer.js";

const aiRouter = express.Router();
// api key point for generates api
aiRouter.post('/generate-article', auth ,generateArtical)
aiRouter.post('/generate-blog-title', auth ,generateBlogTitle)
aiRouter.post('/generate-image', auth ,generateImage)
aiRouter.post('/remove-image-background',upload.single('image'), auth ,removeImageBackground)
aiRouter.post('/remove-image-object',upload.single('image'), auth ,removeImageObject)
aiRouter.post('/resume-review',upload.single('resume'), auth ,resumeReview)

export default aiRouter    