import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

export interface UploadResult {
    url: string;
    publicId: string;
}

export class ImageHandler {
    static async handleUpload(file: File, folder = "uploads"): Promise<UploadResult> {
        const arrayBuffer = await file.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);

        return new Promise((resolve, reject) => {
            const uploadStream = cloudinary.uploader.upload_stream(
                { folder, resource_type: "auto" },
                (error, result) => {
                    if (error || !result) return reject(error);
                    resolve({
                        url: result.secure_url,
                        publicId: result.public_id,
                    });
                }
            );
            uploadStream.end(buffer);
        });
    }

    static async safeDelete(publicId?: string): Promise<void> {
        if (!publicId) return;
        try {
            await cloudinary.uploader.destroy(publicId);
        } catch (error: any) {
            console.error("Delete Error:", error);
        }
    }
}