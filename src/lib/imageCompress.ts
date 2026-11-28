import { validateAvatarFile } from "./validation";

export interface CompressedAvatarResult {
  blob: Blob;
  dataUrl: string;
  sizeBytes: number;
}

/**
 * Kompresi avatar client-side menggunakan Canvas ke <= ~200KB (WebP/JPEG 256x256)
 * sebelum diunggah ke Supabase Storage (PRDPortofolio.md §5 Act 7 & §7.4).
 */
export async function compressAvatarImage(
  file: File,
  maxDimension = 256,
  quality = 0.82
): Promise<CompressedAvatarResult> {
  const check = validateAvatarFile(file);
  if (!check.valid) {
    throw new Error(check.error);
  }

  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Gagal membaca file gambar."));
    reader.readAsDataURL(file);
  });

  // Fallback for non-canvas test environments (e.g. JSDOM)
  if (typeof document === "undefined") {
    return { blob: file, dataUrl, sizeBytes: file.size };
  }

  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("File gambar tidak dapat diproses."));
    image.src = dataUrl;
  });

  const canvas = document.createElement("canvas");
  const scale = Math.min(1, maxDimension / Math.max(img.width || 1, img.height || 1));
  canvas.width = Math.max(1, Math.round((img.width || maxDimension) * scale));
  canvas.height = Math.max(1, Math.round((img.height || maxDimension) * scale));

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    return { blob: file, dataUrl, sizeBytes: file.size };
  }

  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

  const blob = await new Promise<Blob>((resolve) => {
    canvas.toBlob(
      (out) => resolve(out ?? file),
      "image/webp",
      quality
    );
  });

  const compressedDataUrl = canvas.toDataURL("image/webp", quality);
  return {
    blob,
    dataUrl: compressedDataUrl,
    sizeBytes: blob.size,
  };
}
