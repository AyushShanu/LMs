import multer from "multer";
import path from "path";
import fs from "fs-extra";
import extract from "extract-zip";

export const config = {
  api: {
    bodyParser: false, // Disable Next.js bodyParser so Multer can handle the request
  },
};

// Configure Multer for file upload
const uploadDir = path.join(process.cwd(), "public/scorm-packages");
fs.ensureDirSync(uploadDir); // Ensure the directory exists

const storage = multer.diskStorage({
  destination: uploadDir,
  filename: (req, file, cb) => cb(null, file.originalname),
});

const upload = multer({ storage });

// API Route for SCORM Upload & Extraction
export default function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ success: false, message: "Method not allowed" });
  }

  upload.single("scormPackage")(req, res, async (err) => {
    if (err) {
      return res.status(500).json({ success: false, message: "Upload failed" });
    }

    const { file } = req;
    if (!file) {
      return res.status(400).json({ success: false, message: "No file uploaded" });
    }

    const zipPath = path.join(uploadDir, file.filename);
    const extractPath = path.join(uploadDir, file.filename.replace(".zip", ""));

    try {
      console.log(`📂 Extracting SCORM package: ${zipPath}`);
      await extract(zipPath, { dir: extractPath });
      await fs.remove(zipPath); // Delete the ZIP file after extraction

      const indexPath = path.join(extractPath, "story.html");
      if (!fs.existsSync(indexPath)) {
        return res.status(400).json({ success: false, message: "SCORM package must contain index.html" });
      }

      const url = `/scorm-packages/${file.filename.replace(".zip", "")}/story.html`;
      return res.json({ success: true, url });
    } catch (error) {
      console.error("❌ Extraction Error:", error);
      return res.status(500).json({ success: false, message: "Failed to extract SCORM package." });
    }
  });
}
