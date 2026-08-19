import { Router, Request, Response } from 'express';
import { requireAuth } from '../auth';
import {
  getPublicCloudinaryConfig,
  uploadBase64Image,
  isCloudinaryFullyConfigured,
  getCloudinaryClient,
} from '../cloudinary';
import { db } from '../db';

export const cloudinaryRouter = Router();

// GET /api/cloudinary/config
cloudinaryRouter.get('/config', (req: Request, res: Response) => {
  const config = getPublicCloudinaryConfig();
  return res.json({
    success: true,
    data: config,
  });
});

// POST /api/cloudinary/upload (Admin upload)
cloudinaryRouter.post('/upload', requireAuth, async (req: Request, res: Response) => {
  try {
    const { image, folder, title, category } = req.body;

    if (!image) {
      return res.status(400).json({
        success: false,
        message: 'No image data provided. Expected a base64 Data URI or image payload.',
      });
    }

    if (!isCloudinaryFullyConfigured()) {
      return res.status(400).json({
        success: false,
        message:
          'Cloudinary is not fully configured on the server. Please set CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET, and CLOUDINARY_CLOUD_NAME in Settings or environment variables.',
      });
    }

    const uploadResult = await uploadBase64Image(image, folder || 'almiraj_marquee');

    // Optionally create Media Item in DB if title is supplied
    let mediaItem = null;
    if (title) {
      mediaItem = db.createMedia({
        title: title,
        url: uploadResult.url,
        type: 'image',
        category: category || 'Gallery',
        thumbnailUrl: uploadResult.thumbnailUrl,
      });
    }

    return res.json({
      success: true,
      message: 'Image uploaded to Cloudinary successfully!',
      data: {
        ...uploadResult,
        mediaItem,
      },
    });
  } catch (error: any) {
    console.error('Cloudinary upload error:', error);
    return res.status(500).json({
      success: false,
      message: error.message || 'Failed to upload image to Cloudinary.',
    });
  }
});

// POST /api/cloudinary/sign (Generates signature for direct client-to-Cloudinary upload)
cloudinaryRouter.post('/sign', requireAuth, (req: Request, res: Response) => {
  try {
    const client = getCloudinaryClient();
    const timestamp = Math.round(new Date().getTime() / 1000);
    const folder = req.body.folder || 'almiraj_marquee';
    const apiSecret = process.env.CLOUDINARY_API_SECRET;

    if (!apiSecret) {
      return res.status(400).json({
        success: false,
        message: 'CLOUDINARY_API_SECRET is missing. Cannot sign upload payload.',
      });
    }

    const paramsToSign = {
      timestamp,
      folder,
    };

    const signature = client.utils.api_sign_request(paramsToSign, apiSecret);
    const config = getPublicCloudinaryConfig();

    return res.json({
      success: true,
      data: {
        signature,
        timestamp,
        folder,
        apiKey: config.apiKey,
        cloudName: config.cloudName,
      },
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message || 'Failed to generate Cloudinary signature.',
    });
  }
});
