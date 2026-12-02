interface SoftwareApplicationSchemaProps {
    toolName: string
    toolSlug: string
    description: string
    category?: string
    subCategory?: string
}

const IMAGE_TOOL_SLUGS = new Set([
    "image-compressor",
    "resize-image",
    "passport-photo",
    "remove-background",
    "heic-to-jpg",
    "jpg-to-png",
    "png-to-jpg",
    "webp-converter",
    "bmp-to-jpg",
    "gif-to-png",
    "svg-to-png",
])

const DEVELOPER_TOOL_SLUGS = new Set([
    "csv-to-json",
    "json-to-csv",
    "xml-to-json",
    "base64",
    "qr-code-generator",
])

function resolveCategories(toolSlug: string, explicitCategory?: string, explicitSubCategory?: string) {
    if (IMAGE_TOOL_SLUGS.has(toolSlug)) {
        return {
            applicationCategory: explicitCategory ?? "MultimediaApplication",
            applicationSubCategory: explicitSubCategory ?? "Image Tools",
        }
    }
    if (DEVELOPER_TOOL_SLUGS.has(toolSlug)) {
        return {
            applicationCategory: explicitCategory ?? "DeveloperApplication",
            applicationSubCategory: explicitSubCategory ?? "Developer & Data Tools",
        }
    }
    return {
        applicationCategory: explicitCategory ?? "UtilitiesApplication",
        applicationSubCategory: explicitSubCategory ?? "PDF Tools",
    }
}

export function SoftwareApplicationSchema({
    toolName,
    toolSlug,
    description,
    category,
    subCategory,
}: SoftwareApplicationSchemaProps) {
    // Prevent accidental "Convertify Convertify ..." when callers already prefix the brand.
    const normalizedName = toolName.replace(/^Convertify\s+/i, "").trim()
    const { applicationCategory, applicationSubCategory } = resolveCategories(
        toolSlug,
        category,
        subCategory
    )
    const toolUrl = `https://convertify.work/${toolSlug}`

    const softwareSchema = {
        "@context": "https://schema.org",
        "@type": ["SoftwareApplication", "WebApplication"],
        "@id": `${toolUrl}#app`,
        "name": `Convertify ${normalizedName}`,
        "applicationCategory": applicationCategory,
        "applicationSubCategory": applicationSubCategory,
        "operatingSystem": "Windows, macOS, Linux, ChromeOS, iOS, Android",
        "description": description,
        "url": toolUrl,
        "screenshot": "https://convertify.work/images/og-banner.png",
        "offers": {
            "@type": "Offer",
            "price": "0",
            "priceCurrency": "USD"
        },
        "softwareVersion": "2.1",
        "datePublished": "2024-01-01",
        "dateModified": "2026-12-02",
        "author": {
            "@id": "https://convertify.work/#organization"
        },
        "publisher": {
            "@id": "https://convertify.work/#organization"
        },
        "isPartOf": {
            "@id": "https://convertify.work/#website"
        },
        "featureList": [
            "100% free with no sign-up required",
            "Files up to 200 MB processed locally",
            "No watermarks added",
            "Client-side browser processing — files never leave your device",
            "Works on desktop and mobile browsers"
        ],
        "browserRequirements": "Requires JavaScript. Works with Chrome, Firefox, Safari, Edge",
        "softwareRequirements": "Modern web browser with JavaScript enabled",
        "permissions": "No special permissions required",
        "isAccessibleForFree": true,
        "inLanguage": "en"
    }

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
        />
    )
}
