import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { Article } from "@/models/article.model";
import { nanoid } from "nanoid";

export const maxDuration = 60;

const slugify = (text: string) =>
    text.toLowerCase().trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");

export async function POST(request: Request) {
    try {
        await connectDB();

        const body = await request.json();

        const { batchId, articles, imageUrl, imagePublicId } = body;

        const userId = request.headers.get('user-id');

        if (!userId) {
            return NextResponse.json({ success: false, error: "unauthorized user" }, { status: 401 });
        }

        const docs = articles.map((item: any) => ({
            userId,
            batchId,
            title: item.title,
            articleContent: item.articleHtml,
            metaDesc: item.metaHtml,
            slug: `${slugify(item.title)}-${nanoid(6)}`,
            image: { url: imageUrl, publicId: imagePublicId }
        }));

        const saved = await Article.insertMany(docs, { ordered: false });
        return NextResponse.json({
            success: true,
            urls: saved.map(a => ({ Title: a.title, URL: `http://gorankory.vercel.app/blogs/${a.slug}` }))
        });
    } catch (e: any) {
        return NextResponse.json({ success: false, error: e.message }, { status: 500 });
    }
}