import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { Article } from '@/models/article.model';

export async function GET(request: Request) {
  try {
    await connectDB();

    const userId = request.headers.get('user-id');

    const totalArticles = await Article.find({ userId }).countDocuments();
    
    const tenDaysAgo = new Date();

    tenDaysAgo.setDate(tenDaysAgo.getDate() - 80);

    const expiringSoon = await Article.countDocuments({ userId, createdAt: { $lt: tenDaysAgo } });

    const batches = await Article.find({ userId }).distinct('batchId');

    const totalBatches = batches.length;

    return NextResponse.json({
      success: true,
      data: { totalArticles, expiringSoon, totalBatches }
    });

  } catch (error) {

    return NextResponse.json({ success: false, error: 'Stats failed' }, { status: 500 });
    
  }
}