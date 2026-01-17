import { NextResponse } from "next/server";
import { ImageHandler } from "@/lib/image.handler";

export async function POST(req: Request) {
    try {
        const formData = await req.formData();
        const image = formData.get("image") as File;

        if (!image) return NextResponse.json({ success: false, error: "No image" }, { status: 400 });

        const result = await ImageHandler.handleUpload(image, "article-images");
        return NextResponse.json({ success: true, ...result });
    } catch (error: any) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}

export async function DELETE(req: Request) {
    try {
        const { publicId } = await req.json();
        if (!publicId) return NextResponse.json({ success: false }, { status: 400 });

        await ImageHandler.safeDelete(publicId);
        return NextResponse.json({ success: true });
    } catch (error: any) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}