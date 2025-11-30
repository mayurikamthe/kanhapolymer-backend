import express from "express";
import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";
import Design from "../models/Design.js";

const router = express.Router();

// Path setup for multer
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, "../uploads")),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, "logo_" + Date.now() + ext);
  }
});
const upload = multer({ storage });

// POST — Save design
router.post("/design", upload.single("logo"), async (req, res) => {
  try {
    const logoUrl = req.file ? `/uploads/${req.file.filename}` : "";

    const newDesign = await Design.create({
      material: req.body.material,
      handle: req.body.handle,
      color: req.body.color,
      size: req.body.size,
      logoUrl,
    });

    res.json({ success: true, design: newDesign });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server Error" });
  }
});

// GET — All designs
router.get("/designs", async (req, res) => {
  const designs = await Design.find().sort({ createdAt: -1 });
  res.json({ success: true, designs });
});

export default router;
