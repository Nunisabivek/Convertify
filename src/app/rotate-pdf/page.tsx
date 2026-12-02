import { Metadata } from "next"
import RotatePdfClient from "./client"
import { IS_MOBILE_BUILD } from "@/lib/is-mobile-build"
import MobileToolFrame from "@/components/mobile/MobileToolFrame"
import { FAQSchema } from "@/components/seo/faq-schema"
import { BreadcrumbSchema } from "@/components/seo/breadcrumb-schema"
import { SoftwareApplicationSchema } from "@/components/seo/software-schema"
import { RelatedTools } from "@/components/seo/related-tools"
import { RelatedBlogPosts } from "@/components/seo/related-blog-posts"
import { getBlogPostsForTool } from "@/lib/tool-blog-mapping"
import { allIndexableBlogPosts } from "@/lib/blog-data"
import { ToolSeoContent } from "@/components/seo/tool-seo-content"
import { ToolDeepGuide } from "@/components/seo/tool-deep-guide"
import { toolContentData } from "@/lib/tool-content-data"
import { toolSeoData } from "@/lib/seo-data"

const seoData = toolSeoData["rotate-pdf"]
const contentData = toolContentData["rotate-pdf"]

export const metadata: Metadata = {
    title: seoData.title,
    description: seoData.description,
    keywords: seoData.keywords,
    alternates: {
        canonical: "https://convertify.work/rotate-pdf",
    },
    openGraph: {
        title: seoData.title,
        description: seoData.description,
        url: "https://convertify.work/rotate-pdf",
        siteName: "Convertify",
        type: "website",
        images: [{ url: "https://convertify.work/images/og-banner.png", width: 1200, height: 630, alt: seoData.title }],
    },
    twitter: {
        card: "summary_large_image",
        title: seoData.title,
        description: seoData.description,
        images: ["https://convertify.work/images/og-banner.png"],
    },
}

export default function Page() {
    if (IS_MOBILE_BUILD) return <MobileToolFrame toolId="rotate-pdf"><RotatePdfClient /></MobileToolFrame>

    const relatedBlogSlugs = getBlogPostsForTool('rotate-pdf')
    const relatedBlogs = allIndexableBlogPosts.filter(post => relatedBlogSlugs.includes(post.slug))

    return (
        <div className="flex flex-col items-center">

            {/* Structured Data Schemas */}
            <BreadcrumbSchema
                items={[
                    { name: "Home", url: "/" },
                    { name: "All Tools", url: "/all-tools" },
                    { name: "Rotate PDF", url: "/rotate-pdf" }
                ]}
            />
            <SoftwareApplicationSchema
                toolName="Convertify PDF Rotator"
                toolSlug="rotate-pdf"
                description={seoData.description}
            />

            <section className="w-full py-8 bg-gradient-to-b from-pink-50 to-white">
                <div className="max-w-4xl mx-auto px-4 text-center mb-8">
                    <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-3">
                        {seoData.h1}
                    </h1>
                    <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                        Convertify Rotate PDF — fix page orientation instantly. No install needed, completely free.
                    </p>
                </div>
                <RotatePdfClient />
            </section>

            {/* SEO Content Section */}
            <ToolSeoContent
                toolName="Convertify PDF Rotator"
                description={contentData.description}
            />

            {/* Long-form guide */}
            <ToolDeepGuide toolSlug="rotate-pdf" toolName="PDF Rotator" />

            <FAQSchema toolName="PDF Rotation" faqs={seoData.faqs} />
            <RelatedBlogPosts
                toolSlug="rotate-pdf"
                posts={relatedBlogs}
                title="📚 Guides & Tutorials"
            />

            <RelatedTools currentTool="/rotate-pdf" />
        </div>
    )
}
