import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { Article } from "@/models/article.model";
import { ImageHandler } from "@/lib/image.handler";
import { nanoid } from "nanoid";

export const maxDuration = 60; 

const slugify = (text: string) =>
    text.toLowerCase().trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");

export async function POST(req: Request) {
    try {
        await connectDB();
        const formData = await req.formData();
        
        const articlesRaw = formData.get("articles") as string;
        const userId = formData.get("userId") as string;
        const batchId = formData.get("batchId") as string; // Received from frontend
        const imageUrl = formData.get("imageUrl") as string; // Already uploaded URL
        const imagePublicId = formData.get("imagePublicId") as string;

        const articles = JSON.parse(articlesRaw);

        const processed = articles.map((item: any) => ({
            userId,
            batchId,
            title: item.title || "Untitled",
            articleContent: item.articleHtml || "",
            metaDesc: item.metaHtml || "",
            slug: `${slugify(item.title || "post")}-${nanoid(6)}`,
            image: { url: imageUrl, publicId: imagePublicId }
        }));

        const savedArticles = await Article.insertMany(processed, { ordered: false });

        const urls = savedArticles.map((a) => ({
            Title: a.title,
            URL: `https://gorankory.vercel.app/blogs/${a.slug}`,
        }));

        return NextResponse.json({ success: true, urls });
    } catch (error: any) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}