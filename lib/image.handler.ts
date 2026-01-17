import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME!,
    api_key: process.env.CLOUDINARY_API_KEY!,
    api_secret: process.env.CLOUDINARY_API_SECRET!,
});

export interface UploadResult {
    url: string;
    publicId: string;
}

export class ImageHandler {
    /**
     * Uploads a File object (from formData)
     */
    static async handleUpload(
        file: File,
        folder = "uploads"
    ): Promise<UploadResult> {
        const buffer = Buffer.from(await file.arrayBuffer());

        return new Promise((resolve, reject) => {
            cloudinary.uploader
                .upload_stream(
                    {
                        folder,
                        resource_type: "image",
                    },
                    (error, result) => {
                        if (error || !result) {
                            return reject(error);
                        }

                        resolve({
                            url: result.secure_url,
                            publicId: result.public_id,
                        });
                    }
                )
                .end(buffer);
        });
    }

    /**
     * Safe delete (idempotent)
     */
    static async safeDelete(publicId?: string): Promise<void> {
        if (!publicId) return;

        try {
            await cloudinary.uploader.destroy(publicId, {
                resource_type: "image",
            });
        } catch (error: any) {
            if (error?.http_code === 404) return;
            throw error;
        }
    }
}