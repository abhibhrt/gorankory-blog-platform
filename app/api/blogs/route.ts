import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { Article } from "@/models/article.model";

const LIMIT = 10;

export async function GET(req: Request) {
  try {
    await connectDB();

    const { searchParams } = new URL(req.url);
    const cursor = searchParams.get("cursor");

    const query: any = {};
    if (cursor) {
      query.createdAt = { $lt: new Date(cursor) };
    }

    const blogs = await Article.find(query)
      .select("title slug image createdAt")
      .sort({ createdAt: -1 })
      .limit(LIMIT + 1);

    const hasMore = blogs.length > LIMIT;
    const items = hasMore ? blogs.slice(0, LIMIT) : blogs;

    return NextResponse.json({
      success: true,
      blogs: items,
      nextCursor: hasMore
        ? items[items.length - 1].createdAt
        : null,
      hasMore,
    });
  } catch (error) {
    console.error("BLOG FETCH ERROR:", error);
    return NextResponse.json(
      { success: false, error: "Fetching failed" },
      { status: 500 }
    );
  }
}
