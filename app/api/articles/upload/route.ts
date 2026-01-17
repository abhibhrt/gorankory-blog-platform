import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { Article } from "@/models/article.model";
import { ImageHandler, ImageRequest } from "@/lib/image.handler";
import { nanoid } from "nanoid";

const slugify = (text: string) =>
    text
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { articles, userId, image } = body;

        if (!articles || articles.length === 0) {
            return NextResponse.json(
                { error: "No articles received" },
                { status: 400 }
            );
        }

        await connectDB();

        await ImageHandler.handleUpload(
            req as ImageRequest,
            image,
            "article-images"
        );

        const batchId = nanoid(10);
        const imageUrl = (req as ImageRequest).imageUrl || "";
        const imagePublicId = (req as ImageRequest).imagePublicId || "";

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
            urls,
            batchId,
        });
    } catch (error: any) {
        console.error("ARTICLE BATCH CREATE ERROR:", error);
        return NextResponse.json(
            { success: false, error: error.message },
            { status: 500 }
        );
    }
}