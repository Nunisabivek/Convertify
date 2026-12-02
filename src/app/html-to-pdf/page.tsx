import { Metadata } from "next"
import HtmlToPdfClient from "./client"
import { FAQSchema } from "@/components/seo/faq-schema"
import { BreadcrumbSchema } from "@/components/seo/breadcrumb-schema"
import { SoftwareApplicationSchema } from "@/components/seo/software-schema"
import { RelatedTools } from "@/components/seo/related-tools"
import { ToolSeoContent } from "@/components/seo/tool-seo-content"
import { ToolDeepGuide } from "@/components/seo/tool-deep-guide"
import { toolContentData } from "@/lib/tool-content-data"
import { toolSeoData } from "@/lib/seo-data"

const seoData = toolSeoData["html-to-pdf"]
const contentData = toolContentData["html-to-pdf"]

export const metadata: Metadata = {
    title: seoData.title,
    description: seoData.description,
    keywords: seoData.keywords,
    alternates: {
        canonical: "https://convertify.work/html-to-pdf",
    },
    openGraph: {
        title: seoData.title,
        description: seoData.description,
        url: "https://convertify.work/html-to-pdf",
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
    return (
        <div className="flex flex-col items-center">
            
            {/* Structured Data Schemas */}
            <BreadcrumbSchema 
                items={[
                    { name: "Home", url: "/" },
                    { name: "All Tools", url: "/all-tools" },
                    { name: "HTML to PDF", url: "/html-to-pdf" }
                ]}
            />
            <SoftwareApplicationSchema
                toolName="HTML to PDF Converter"
                toolSlug="html-to-pdf"
                description={seoData.description}
            />
            
<section className="w-full py-8 bg-gradient-to-b from-rose-50 to-white">
                <div className="max-w-4xl mx-auto px-4 text-center mb-8">
                    <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-3">
                        {seoData.h1}
                    </h1>
                    <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                        Paste any HTML code and get its text as a PDF. Tags, CSS and images are stripped, so the result is plain text on A4 pages.
                    </p>
                </div>
                <HtmlToPdfClient />
            </section>

            {/* SEO Content Section */}
            <ToolSeoContent
                toolName="HTML to PDF Converter"
                description={contentData.description}
            />

            {/* Long-form guide */}
            <ToolDeepGuide toolSlug="html-to-pdf" toolName="HTML to PDF Converter" />

            <FAQSchema toolName="HTML to PDF Conversion" faqs={seoData.faqs} />
            <RelatedTools currentTool="/html-to-pdf" />
        </div>
    )
}
