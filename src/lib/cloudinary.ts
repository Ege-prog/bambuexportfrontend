import { v2 as cloudinary } from 'cloudinary';

export { cloudinary };

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const FOLDER = 'bambu-export/categories';

export function uploadImageBuffer(buffer: Buffer, publicId: string): Promise<{ url: string }> {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: FOLDER, public_id: publicId, resource_type: 'image' },
      (err, result) => {
        if (err || !result) { reject(err ?? new Error('Cloudinary upload returned no result')); return; }
        resolve({ url: result.secure_url });
      }
    );
    stream.end(buffer);
  });
}

// Best-effort cleanup — only acts on URLs that belong to this project's own
// Cloudinary cloud (an admin can also paste an arbitrary external image URL
// via the "paste URL" tab, which must never be sent to cloudinary.destroy).
export async function deleteImageByUrl(url: string): Promise<void> {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  if (!cloudName || !url.includes(`res.cloudinary.com/${cloudName}/`)) return;

  const match = url.match(/\/upload\/(?:v\d+\/)?(.+?)(?:\.[a-zA-Z0-9]+)?$/);
  if (!match) return;
  const publicId = match[1];

  try {
    await cloudinary.uploader.destroy(publicId, { resource_type: 'image' });
  } catch (err) {
    console.error('[cloudinary] Failed to delete asset', publicId, err);
  }
}
