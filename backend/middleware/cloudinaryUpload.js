import 'dotenv/config';
import { createHash } from 'node:crypto';

const cloudinaryConfigured = Boolean(
  process.env.CLOUDINARY_CLOUD_NAME &&
  process.env.CLOUDINARY_API_KEY &&
  process.env.CLOUDINARY_API_SECRET
);

async function uploadBuffer(buffer, mimeType, publicId) {
  const timestamp = Math.floor(Date.now() / 1000);
  const folder = 'prompt-to-invoice/business-profiles';
  const signature = createHash('sha1')
    .update(`folder=${folder}&public_id=${publicId}&timestamp=${timestamp}${process.env.CLOUDINARY_API_SECRET}`)
    .digest('hex');

  const form = new FormData();
  form.append('file', new Blob([buffer], { type: mimeType }), `${publicId}`);
  form.append('api_key', process.env.CLOUDINARY_API_KEY);
  form.append('timestamp', String(timestamp));
  form.append('folder', folder);
  form.append('public_id', publicId);
  form.append('signature', signature);

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${process.env.CLOUDINARY_CLOUD_NAME}/image/upload`,
    { method: 'POST', body: form }
  );
  const result = await response.json();
  if (!response.ok) {
    throw new Error(result?.error?.message || 'Cloudinary rejected the upload');
  }
  return result;
}

export async function uploadBusinessProfileImages(req, res, next) {
  const files = req.files || {};
  const imageFields = ['logoName', 'stampName', 'signatureNameMeta'];

  if (!imageFields.some((field) => files[field]?.length)) return next();
  if (!cloudinaryConfigured) {
    return res.status(503).json({
      success: false,
      message: 'Image storage is not configured on the server.',
    });
  }

  try {
    for (const field of imageFields) {
      const file = files[field]?.[0];
      if (!file) continue;

      const result = await uploadBuffer(
        file.buffer,
        file.mimetype,
        `${field.replace(/Name(Meta)?$/, '').toLowerCase()}-${Date.now()}-${Math.round(Math.random() * 1e9)}`
      );
      file.path = result.secure_url;
      file.filename = result.public_id;
    }
    return next();
  } catch (error) {
    console.error('Cloudinary image upload failed:', error.message);
    return res.status(502).json({
      success: false,
      message: 'Image upload failed. Please try again.',
    });
  }
}
