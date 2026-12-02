interface GalleryUploadResult {
  urls: string[];
  failed: number;
  oversized: number;
}

export async function uploadGalleryImages(files: File[]): Promise<GalleryUploadResult> {
  const maxFileSize = 5 * 1024 * 1024;
  const validFiles = files.filter((file) => file.size <= maxFileSize);
  const oversized = files.length - validFiles.length;

  const uploadFile = async (file: File) => {
    const formData = new FormData();
    formData.append("file", file);

    const response = await fetch("/api/upload", { method: "POST", body: formData });
    const data: { url?: string } = await response.json();

    if (!response.ok || !data.url) {
      throw new Error(`Upload failed for ${file.name}`);
    }

    return data.url;
  };

  const results: PromiseSettledResult<string>[] = [];
  for (let index = 0; index < validFiles.length; index += 3) {
    const batch = validFiles.slice(index, index + 3);
    results.push(...await Promise.allSettled(batch.map(uploadFile)));
  }

  const urls = results.flatMap((result) =>
    result.status === "fulfilled" ? [result.value] : [],
  );

  return {
    urls,
    failed: results.length - urls.length,
    oversized,
  };
}
