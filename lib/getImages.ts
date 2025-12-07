/**
 * Dynamically fetches numbered images from the public/gallery directory
 * Detects actual images that exist in the folder
 */

import { promises as fs } from 'fs';
import path from 'path';

export interface ImageInfo {
  src: string;
  number: number;
}

export async function getGalleryImages(): Promise<ImageInfo[]> {
  try {
    const galleryPath = path.join(process.cwd(), 'public', 'gallery');
    const files = await fs.readdir(galleryPath);
    
    // Filter only .jpg files and extract numbers
    const imageFiles = files
      .filter((file) => file.endsWith('.jpg'))
      .map((file) => {
        const number = parseInt(file.replace('.jpg', ''), 10);
        return { number, src: `/gallery/${file}` };
      })
      .filter((item) => !isNaN(item.number))
      .sort((a, b) => a.number - b.number);
    
    return imageFiles;
  } catch (error) {
    console.error('Error reading gallery directory:', error);
    // Return empty array if directory doesn't exist or error occurs
    return [];
  }
}

/**
 * Get a limited number of preview images for the home page
 */
export async function getPreviewImages(limit: number = 6): Promise<ImageInfo[]> {
  const allImages = await getGalleryImages();
  return allImages.slice(0, limit);
}

