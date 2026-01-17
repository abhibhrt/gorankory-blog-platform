import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME!,
    api_key: process.env.CLOUDINARY_API_KEY!,
    api_secret: process.env.CLOUDINARY_API_SECRET!,
});

export interface ImageRequest extends Request {
    imageUrl?: string;
    imagePublicId?: string;
}

export class ImageHandler {
    static async handleUpload(
        req: ImageRequest,
        image?: string,
        folder = "uploads"
    ): Promise<void> {
        if (!image) return;

        const result = await cloudinary.uploader.upload(image, {
            folder,
            resource_type: "image",
        });

        req.imageUrl = result.secure_url;
        req.imagePublicId = result.public_id;
    }

    static async safeDelete(publicId?: string): Promise<void> {
        if (!publicId) return;
        try {
            await cloudinary.api.resource(publicId);
            await cloudinary.uploader.destroy(publicId);
        } catch (error: any) {
            if (error?.http_code === 404) return;
            throw error;
        }
    }
}