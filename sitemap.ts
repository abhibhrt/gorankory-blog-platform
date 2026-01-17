import { MetadataRoute } from 'next';
import { connectDB } from '@/lib/db';
import { Article } from '@/models/article.model';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    await connectDB();
    const articles = await Article.find({}).select('slug updatedAt');

    const articleEntries: MetadataRoute.Sitemap = articles.map((article) => ({
        url: `https://gorankory.com/blogs/${article.slug}`,
        lastModified: article.updatedAt,
        changeFrequency: 'weekly',
        priority: 0.7,
    }));

    return [
        {
            url: 'https://gorankory.com',
            lastModified: new Date(),
            changeFrequency: 'daily',
            priority: 1,
        },
        ...articleEntries,
    ];
}