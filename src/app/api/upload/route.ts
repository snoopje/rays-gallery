import { NextRequest, NextResponse } from 'next/server';
import { writeFile, mkdir } from 'fs/promises';
import path from 'path';
import sharp from 'sharp';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;
    const galleryId = formData.get('galleryId') as string;

    if (!file) {
      return NextResponse.json(
        { error: 'No file provided' },
        { status: 400 }
      );
    }

    // Convert to WebP
    const buffer = await file.arrayBuffer();
    const webpBuffer = await sharp(buffer)
      .webp({ quality: 90 })
      .toBuffer();

    // Generate unique filename
    const timestamp = Date.now();
    const filename = `${timestamp}-${file.name.split('.')[0]}.webp`;
    const uploadDir = path.join(process.cwd(), 'public', 'uploads', galleryId);
    const filepath = path.join(uploadDir, filename);

    // Ensure directory exists
    await mkdir(uploadDir, { recursive: true });

    // Write file
    await writeFile(filepath, webpBuffer);

    // Return URL
    const imageUrl = `/uploads/${galleryId}/${filename}`;

    return NextResponse.json({
      success: true,
      imageUrl,
      filename,
    });
  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json(
      { error: 'Upload failed' },
      { status: 500 }
    );
  }
}
