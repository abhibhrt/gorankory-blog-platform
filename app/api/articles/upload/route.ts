import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { Article } from "@/models/article.model";
import { ImageHandler } from "@/lib/image.handler";
import { nanoid } from "nanoid";

// Increase timeout for Vercel (Pro plan only, otherwise defaults to 10-60s)
export const maxDuration = 60; 

const slugify = (text: string) =>
    text
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");

export async function POST(req: Request) {
    try {
        await connectDB(); // Connect early to ensure DB is ready

        const formData = await req.formData();
        const articlesRaw = formData.get("articles");
        const userId = formData.get("userId") as string;
        const image = formData.get("image") as File | null;

        if (!articlesRaw) {
            return NextResponse.json({ success: false, error: "No articles received" }, { status: 400 });
        }

        const articles = JSON.parse(articlesRaw as string);

        if (!Array.isArray(articles) || articles.length === 0) {
            return NextResponse.json({ success: false, error: "Articles array empty" }, { status: 400 });
        }

        // Handle Image Upload
        let imageUrl = "";
        let imagePublicId = "";

        if (image && image.size > 0) {
            try {
                const uploadResult = await ImageHandler.handleUpload(image, "article-images");
                imageUrl = uploadResult.url;
                imagePublicId = uploadResult.publicId;
            } catch (imgErr) {
                console.error("Cloudinary Upload Error:", imgErr);
                // Decide if you want to fail the whole request or continue without image
            }
        }

        const batchId = nanoid(10);

        const processedArticles = articles.map((item: any) => ({
            userId,
            title: item.title || "Untitled",
            articleContent: item.articleHtml || "No Content",
            metaDesc: item.metaHtml || "No Meta",
            slug: `${slugify(item.title || "post")}-${nanoid(6)}`,
            batchId,
            image: {
                url: imageUrl,
                publicId: imagePublicId,
            },
        }));

        // Use insertMany with ordered: false for better performance in production
        const savedArticles = await Article.insertMany(processedArticles, { ordered: false });

        const urls = savedArticles.map((a) => ({
            Title: a.title,
            URL: `https://gorankory.vercel.app/blogs/${a.slug}`,
        }));

        return NextResponse.json({
            success: true,
            batchId,
            urls,
        });
    } catch (error: any) {
        console.error("PRODUCTION ERROR:", error);
        return NextResponse.json(
            { success: false, error: error?.message || "Internal Server Error" },
            { status: 500 }
        );
    }
}