import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { Article } from "@/models/article.model";

const LIMIT = 10;

export async function GET(req: Request) {
    try {
        await connectDB();

        const { searchParams } = new URL(req.url);
        const userId = searchParams.get("userId");
        const page = Number(searchParams.get("page")) || 1;

        if (!userId) {
            return NextResponse.json(
                { error: "User ID is required" },
                { status: 400 }
            );
        }

        const skip = (page - 1) * LIMIT;

        const articles = await Article.find({ userId })
            .select("title slug createdAt")
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(LIMIT);

        const totalCount = await Article.countDocuments({ userId });

        return NextResponse.json({
            success: true,
            articles,
            pagination: {
                page,
                limit: LIMIT,
                total: totalCount,
                hasMore: skip + articles.length < totalCount,
            },
        });
    } catch (error) {
        return NextResponse.json(
            { error: "Failed to fetch articles" },
            { status: 500 }
        );
    }
}