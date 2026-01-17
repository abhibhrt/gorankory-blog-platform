import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { Article } from '@/models/article.model';

export async function GET() {
  try {
    await connectDB();
    
    // 1. Total Articles
    const totalArticles = await Article.countDocuments();
    
    // 2. Expiring Soon (Articles older than 80 days - 10 days left)
    const tenDaysAgo = new Date();
    tenDaysAgo.setDate(tenDaysAgo.getDate() - 80);
    const expiringSoon = await Article.countDocuments({ createdAt: { $lt: tenDaysAgo } });

    // 3. Total Batches (Unique Batch IDs)
    const batches = await Article.distinct('batchId');
    const totalBatches = batches.length;

    return NextResponse.json({
      success: true,
      data: { totalArticles, expiringSoon, totalBatches }
    });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Stats failed' }, { status: 500 });
  }
}