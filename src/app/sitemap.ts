import type { MetadataRoute } from 'next'
import { INDEXABLE_BLOG_SITEMAP_ENTRIES } from '@/lib/blog-sitemap-entries'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = 'https://convertify.work'

    // QUALITY-FIRST STRATEGY: Only include pages with substantial unique
    // content. Blog posts only included if they pass the 350-word minimum.
    // /use-cases/* stay out: they are noindexed templated pages (see
    // use-cases/[slug]/page.tsx). Listing them here also 404'd, because
    // they were emitted without the /use-cases/ prefix.
    //
    // Blog URLs come from blog-sitemap-entries.ts (slug + date only). Do
    // not import blog-data.ts here — that module ships full post bodies
    // and would bloat this route.

    const coreTools = [
        'merge-pdf', 'split-pdf',
        'pdf-to-word', 'word-to-pdf',
        'pdf-to-jpg', 'jpg-to-pdf',
        'pdf-to-png', 'png-to-pdf',
        'excel-to-pdf',
        'rotate-pdf',
        'add-page-numbers',
        'watermark-pdf',
        'organize-pdf',
        'pdf-to-text', 'text-to-pdf',
        'html-to-pdf', 'markdown-to-pdf',
        'tiff-to-pdf',
        'autocad-pdf-editor',
        'sign-pdf',
        'crop-pdf',
        'redact-pdf',
        'repair-pdf',
        'pdf-to-excel',
        'delete-pdf-pages',
        'reorder-pdf',
        'unlock-pdf',
        'protect-pdf',
        'edit-pdf',
        'compare-pdf',
        'pdf-to-powerpoint',
    ]

    // Working first-class tools with unique pages (not Android-only).
    // Do not add /passport or /background-remove — those 404.
    const uniqueTools = [
        'compress-pdf',
        'fit-to-size',
        'passport-photo',
        'remove-background',
        'ocr-pdf', // camera document scanner; the URL predates the rename
    ]

    const secondaryTools = [
        'image-compressor', 'resize-image',
        'heic-to-jpg', 'jpg-to-png', 'png-to-jpg',
        'webp-converter', 'bmp-to-jpg', 'gif-to-png', 'svg-to-png',
        'qr-code-generator',
        'csv-to-json', 'json-to-csv', 'xml-to-json', 'base64',
    ]

    const staticPages: { path: string; priority: number; lastModified?: string }[] = [
        { path: 'all-tools', priority: 0.8, lastModified: '2026-12-02' },
        { path: 'blog', priority: 0.7 },
        { path: 'pricing', priority: 0.6 },
        { path: 'contact', priority: 0.4, lastModified: '2026-10-04' },
        { path: 'security', priority: 0.4, lastModified: '2026-12-02' },
        { path: 'about', priority: 0.4, lastModified: '2026-12-02' },
        { path: 'privacy', priority: 0.3, lastModified: '2026-10-22' },
        { path: 'terms', priority: 0.3, lastModified: '2026-10-04' },
    ]

    // Keep these honest: Google stops trusting lastmod on sites whose dates don't match real changes.
    // Home, all-tools, about, security, and tool schema/linking updated 2026-12-02.
    const lastUpdated = '2026-10-22'
    const homeUpdated = '2026-12-02'
    const toolsUpdated = '2026-12-02'

    const entries: MetadataRoute.Sitemap = [
        {
            url: baseUrl,
            lastModified: homeUpdated,
            changeFrequency: 'weekly',
            priority: 1,
        },
        ...staticPages.map(page => ({
            url: `${baseUrl}/${page.path}`,
            lastModified: page.lastModified ?? lastUpdated,
            changeFrequency: 'monthly' as const,
            priority: page.priority,
        })),
        ...coreTools.map(tool => ({
            url: `${baseUrl}/${tool}`,
            lastModified: toolsUpdated,
            changeFrequency: 'weekly' as const,
            priority: 0.9,
        })),
        ...uniqueTools.map(tool => ({
            url: `${baseUrl}/${tool}`,
            lastModified: toolsUpdated,
            changeFrequency: 'weekly' as const,
            priority: 0.9,
        })),
        ...secondaryTools.map(tool => ({
            url: `${baseUrl}/${tool}`,
            lastModified: toolsUpdated,
            changeFrequency: 'monthly' as const,
            priority: 0.7,
        })),
        ...INDEXABLE_BLOG_SITEMAP_ENTRIES.map(post => ({
            url: `${baseUrl}/blog/${post.slug}`,
            lastModified: post.date,
            changeFrequency: 'monthly' as const,
            priority: 0.7,
        })),
    ]

    return entries
}
