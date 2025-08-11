import express from "express";
import multer from "multer";
import fs from "fs";
import path from "path";

const router = express.Router();

const __dirname = process.cwd();
const UPLOAD_DIR = path.join(__dirname, "uploads");
if (!fs.existsSync(UPLOAD_DIR)) fs.mkdirSync(UPLOAD_DIR);

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, UPLOAD_DIR),
  filename: (req, file, cb) => {
    const safe = file.originalname.replace(/\s+/g, "-");
    const unique = Date.now() + "-" + Math.round(Math.random()*1e9) + "-" + safe;
    cb(null, unique);
  }
});

const upload = multer({ storage });

router.post("/single", upload.single("file"), (req, res) => {
  if (!req.file) return res.status(400).json({ error: "No file uploaded" });
  const url = `/uploads/${req.file.filename}`;
  res.json({ success: true, url });
});

router.post("/multiple", upload.array("files", 10), (req, res) => {
  if (!req.files) return res.status(400).json({ error: "No files uploaded" });
  const urls = req.files.map(f => `/uploads/${f.filename}`);
  res.json({ success: true, urls });
});

export default router;
