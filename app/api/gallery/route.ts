import { NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

export async function GET() {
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
    
    return NextResponse.json(imageFiles);
  } catch (error) {
    console.error('Error reading gallery directory:', error);
    return NextResponse.json({ error: 'Failed to read gallery' }, { status: 500 });
  }
}

