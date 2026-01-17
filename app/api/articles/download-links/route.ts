import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { Article } from '@/models/article.model';
import * as XLSX from 'xlsx';

export async function GET(req: Request) {
    try {
        await connectDB();
        const { searchParams } = new URL(req.url);
        const batchId = searchParams.get('batchId');

        if (!batchId) {
            return NextResponse.json({ error: 'Batch ID is required' }, { status: 400 });
        }

        const articles = await Article.find({ batchId }).select('title slug');

        const data = articles.map(a => ({
            'Article Title': a.title,
            'Live URL': `https://gorankory.vercel.app/blogs/${a.slug}`,
            'Expiry Date': '90 Days from Upload'
        }));

        const worksheet = XLSX.utils.json_to_sheet(data);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "Generated Links");

        const buf = XLSX.write(workbook, { type: 'buffer', bookType: 'xlsx' });

        return new NextResponse(buf, {
            status: 200,
            headers: {
                'Content-Disposition': `attachment; filename="GoRankory_Batch_${batchId}.xlsx"`,
                'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
            },
        });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to generate excel' }, { status: 500 });
    }
}