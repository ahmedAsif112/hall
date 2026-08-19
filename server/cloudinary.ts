import { v2 as cloudinary } from 'cloudinary';
import dotenv from 'dotenv';
import { db } from './db';

dotenv.config();

let isInitialized = false;

export function getCloudinaryClient() {
  const settings = db.getSettings();
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME || settings.cloudinaryCloudName;
  const apiKey = process.env.CLOUDINARY_API_KEY || settings.cloudinaryApiKey;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;

  if (cloudName && apiKey && apiSecret) {
    cloudinary.config({
      cloud_name: cloudName,
      api_key: apiKey,
      api_secret: apiSecret,
      secure: true,
    });
    isInitialized = true;
    return cloudinary;
  }

  // If only cloud_name is present (e.g. for unsigned uploads)
  if (cloudName) {
    cloudinary.config({
      cloud_name: cloudName,
      secure: true,
    });
    return cloudinary;
  }

  return cloudinary;
}

export function isCloudinaryFullyConfigured(): boolean {
  const settings = db.getSettings();
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME || settings.cloudinaryCloudName;
  const apiKey = process.env.CLOUDINARY_API_KEY || settings.cloudinaryApiKey;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;
  return Boolean(cloudName && apiKey && apiSecret);
}

export function getPublicCloudinaryConfig() {
  const settings = db.getSettings();
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME || settings.cloudinaryCloudName || '';
  const apiKey = process.env.CLOUDINARY_API_KEY || settings.cloudinaryApiKey || '';
  const uploadPreset = process.env.CLOUDINARY_UPLOAD_PRESET || settings.cloudinaryUploadPreset || 'almiraj_marquee';
  const hasFullCredentials = isCloudinaryFullyConfigured();

  return {
    cloudName,
    apiKey,
    uploadPreset,
    isConfigured: Boolean(cloudName),
    hasFullCredentials,
  };
}

export async function uploadBase64Image(dataUri: string, folder = 'almiraj_marquee') {
  const client = getCloudinaryClient();
  const hasSecret = Boolean(process.env.CLOUDINARY_API_SECRET);

  if (!hasSecret) {
    throw new Error('CLOUDINARY_API_SECRET is not configured on the server. Please add it to your environment variables or Settings.');
  }

  const result = await client.uploader.upload(dataUri, {
    folder,
    resource_type: 'auto',
    transformation: [
      { quality: 'auto:best' },
      { fetch_format: 'auto' }
    ]
  });

  return {
    url: result.secure_url,
    publicId: result.public_id,
    format: result.format,
    width: result.width,
    height: result.height,
    bytes: result.bytes,
    thumbnailUrl: client.url(result.public_id, {
      width: 400,
      height: 300,
      crop: 'fill',
      quality: 'auto',
      fetch_format: 'auto',
      secure: true,
    })
  };
}
