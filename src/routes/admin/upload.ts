import { Router, Request, Response } from 'express';
import multer from 'multer';
import path from 'path';
import { requireAdmin } from '../../middleware/requireAdmin';
import { asyncHandler } from '../../lib/asyncHandler';
import { uploadImageBuffer } from '../../lib/cloudinary';

const router = Router();
router.use(requireAdmin);

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 8 * 1024 * 1024 }, // 8 MB
  fileFilter: (_req, file, cb) => {
    const allowed = ['.jpg', '.jpeg', '.png', '.webp', '.gif', '.avif'];
    if (allowed.includes(path.extname(file.originalname).toLowerCase())) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed (jpg, png, webp, gif, avif)'));
    }
  },
});

router.post('/', upload.single('image'), asyncHandler(async (req: Request, res: Response) => {
  if (!req.file) {
    res.status(400).json({ error: 'No file uploaded' });
    return;
  }

  const ext  = path.extname(req.file.originalname).toLowerCase();
  const base = path.basename(req.file.originalname, ext)
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 40);
  const publicId = `${base}-${Date.now()}`;

  const { url } = await uploadImageBuffer(req.file.buffer, publicId);
  res.json({ url });
}));

export default router;
