import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { Article } from "@/models/article.model";
import { ImageHandler } from "@/lib/image.handler";
import { nanoid } from "nanoid";

const slugify = (text: string) =>
    text
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");

export async function POST(req: Request) {
    try {
        const formData = await req.formData();

        const articlesRaw = formData.get("articles");
        const userId = formData.get("userId") as string;
        const image = formData.get("image") as File | null;

        if (!articlesRaw) {
            return NextResponse.json(
                { success: false, error: "No articles received" },
                { status: 400 }
            );
        }

        const articles = JSON.parse(articlesRaw as string);

        if (!Array.isArray(articles) || articles.length === 0) {
            return NextResponse.json(
                { success: false, error: "Articles array empty" },
                { status: 400 }
            );
        }

        await connectDB();

        // ✅ IMAGE UPLOAD (SAFE)
        let imageUrl = "";
        let imagePublicId = "";

        if (image) {
            const uploadResult = await ImageHandler.handleUpload(
                image,
                "article-images"
            );

            imageUrl = uploadResult.url;
            imagePublicId = uploadResult.publicId;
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

        const savedArticles = await Article.insertMany(processedArticles);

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
        console.error("ARTICLE BATCH CREATE ERROR:", error);

        return NextResponse.json(
            {
                success: false,
                error: error?.message || "Internal Server Error",
            },
            { status: 500 }
        );
    }
}