import type { MetadataRoute } from 'next'

export const dynamic = 'force-static'

export default function robots(): MetadataRoute.Robots {
    // Disallow paths that should never be crawled or indexed (admin, private, api).
    // Note: NEVER disallow /_next/ because Googlebot and other crawlers need
    // to fetch CSS, JS, and font chunks to render the page correctly.
    const sharedDisallow = [
        '/admin/',
        '/private/',
        '/api/',
    ]

    return {
        rules: [
            {
                userAgent: '*',
                allow: '/',
                disallow: sharedDisallow,
            },
            // AI / LLM search & agent crawlers — explicitly allowed for GEO/AEO citations
            { userAgent: 'GPTBot', allow: '/', disallow: sharedDisallow },
            { userAgent: 'ChatGPT-User', allow: '/', disallow: sharedDisallow },
            { userAgent: 'OAI-SearchBot', allow: '/', disallow: sharedDisallow },
            { userAgent: 'ClaudeBot', allow: '/', disallow: sharedDisallow },
            { userAgent: 'Claude-SearchBot', allow: '/', disallow: sharedDisallow },
            { userAgent: 'Claude-User', allow: '/', disallow: sharedDisallow },
            { userAgent: 'Claude-Web', allow: '/', disallow: sharedDisallow },
            { userAgent: 'anthropic-ai', allow: '/', disallow: sharedDisallow },
            { userAgent: 'PerplexityBot', allow: '/', disallow: sharedDisallow },
            { userAgent: 'Perplexity-User', allow: '/', disallow: sharedDisallow },
            { userAgent: 'Google-Extended', allow: '/', disallow: sharedDisallow },
            { userAgent: 'GoogleOther', allow: '/', disallow: sharedDisallow },
            { userAgent: 'Google-CloudVertexBot', allow: '/', disallow: sharedDisallow },
            { userAgent: 'Applebot-Extended', allow: '/', disallow: sharedDisallow },
            { userAgent: 'MistralAI-User', allow: '/', disallow: sharedDisallow },
            { userAgent: 'CCBot', allow: '/', disallow: sharedDisallow },
            { userAgent: 'YouBot', allow: '/', disallow: sharedDisallow },
            { userAgent: 'Meta-ExternalAgent', allow: '/', disallow: sharedDisallow },
            { userAgent: 'Meta-ExternalFetcher', allow: '/', disallow: sharedDisallow },
            // TikTok's scraper: about half of all crawler requests, no search value. Also blocked in Cloudflare.
            { userAgent: 'Bytespider', disallow: '/' },
            { userAgent: 'DuckAssistBot', allow: '/', disallow: sharedDisallow },
            { userAgent: 'Amazonbot', allow: '/', disallow: sharedDisallow },
            { userAgent: 'cohere-ai', allow: '/', disallow: sharedDisallow },
        ],
        sitemap: 'https://convertify.work/sitemap.xml',
        host: 'https://convertify.work',
    }
}
