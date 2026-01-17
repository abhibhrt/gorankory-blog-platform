import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { Article } from '@/models/article.model';

export async function DELETE(req: Request) {
    try {
        await connectDB();
        const { searchParams } = new URL(req.url);
        const batchId = searchParams.get('batchId');

        if (!batchId) {
            return NextResponse.json({ error: 'Batch ID is required' }, { status: 400 });
        }

        const result = await Article.deleteMany({ batchId });

        return NextResponse.json({
            success: true,
            message: `${result.deletedCount} articles removed successfully.`
        });
    } catch (error) {
        return NextResponse.json({ error: 'Bulk delete failed' }, { status: 500 });
    }
}