import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
    return {
        rules: {
            userAgent: '*',
            allow: ['/', '/blogs/'],
            disallow: ['/dashboard/', '/api/', '/auth/'],
        },
        sitemap: 'https://gorankory.com/sitemap.xml',
    };
}