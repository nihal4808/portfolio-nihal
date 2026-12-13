import * as fs from "fs";
import * as path from "path";

export interface GalleryImage {
  src: string;
  alt: string;
}

export async function fetchGalleryImages(): Promise<GalleryImage[]> {
  const galleryDirectory = path.join(process.cwd(), "public/gallery");
  let sampleImages: GalleryImage[] = [];

  try {
    if (fs.existsSync(galleryDirectory)) {
      const fileNames = fs.readdirSync(galleryDirectory);
      sampleImages = fileNames
        .filter((file) => /\.(jpg|jpeg|png|gif|webp)$/i.test(file))
        .map((file, idx) => ({
          src: `/gallery/${file}`,
          alt: `Photography frame ${idx + 1}`,
        }));
    }
  } catch (error) {
    console.error("Error reading gallery directory:", error);
  }

  return sampleImages;
}
