import { Metadata } from 'next';
import WebHomePage from '@/components/home/WebHomePage';
import { allIndexableBlogPosts } from '@/lib/blog-data';
import { MobileHomePage } from '@/components/mobile';
import { IS_MOBILE_BUILD } from '@/lib/is-mobile-build';
import { appDocumentTitle, MOBILE_HOME_TITLE } from '@/lib/document-title';

// Generate metadata for homepage
export const metadata: Metadata = {
  title: appDocumentTitle('Convertify — Free Online PDF Tools, No Upload', MOBILE_HOME_TITLE),
  description: 'Free PDF tools that run on your device. Merge, compress, and convert without uploading files. No sign-up, no watermark.',
  keywords: ['free pdf tools', 'online pdf converter', 'merge pdf free', 'compress pdf online', 'pdf to word converter', 'pdf to jpg', 'word to pdf', 'split pdf online'],
  alternates: {
    canonical: 'https://convertify.work',
    types: {
      'text/plain': 'https://convertify.work/llms.txt',
    },
  },
  openGraph: {
    title: 'Convertify — Free Online PDF Tools, No Upload',
    description: 'Free PDF tools that run on your device. Merge, compress, and convert without uploading files. No sign-up, no watermark.',
    url: 'https://convertify.work',
    siteName: 'Convertify',
    images: [
      {
        url: 'https://convertify.work/images/og-banner.png',
        width: 1200,
        height: 630,
        alt: 'Convertify - Free Online PDF Tools',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Convertify — Free Online PDF Tools, No Upload',
    description: 'Free PDF tools that run on your device. Merge, compress, and convert without uploading files. No sign-up, no watermark.',
    images: ['https://convertify.work/images/og-banner.png'],
  },
};

// SoftwareApplication Schema for homepage — rendered as native SSR <script> so
// search crawlers and AI agents (GPTBot, ClaudeBot, PerplexityBot) read it in
// the initial HTML without needing JavaScript hydration.
const softwareSchema = {
  '@context': 'https://schema.org',
  '@type': ['SoftwareApplication', 'WebApplication'],
  '@id': 'https://convertify.work/#app',
  name: 'Convertify',
  applicationCategory: 'UtilitiesApplication',
  operatingSystem: 'Windows, macOS, Linux, ChromeOS, iOS, Android',
  isAccessibleForFree: true,
  inLanguage: 'en',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
  },
  description: 'Convertify offers 50 free online PDF, image, and data conversion tools — merge, compress, split, edit, sign, and convert files entirely in your browser with zero server uploads.',
  url: 'https://convertify.work',
  image: 'https://convertify.work/images/og-banner.png',
  featureList: [
    'Merge PDF files',
    'Split PDF pages',
    'Compress PDF to exact KB or MB targets',
    'Convert JPG and PNG to PDF',
    'Convert PDF to JPG, PNG, Word, Excel, and PowerPoint',
    'Edit, sign, redact, crop, and watermark PDFs',
    'Protect PDF with AES-256 password or unlock PDFs',
    'Passport photo maker, background remover, and image converters',
  ],
  softwareVersion: '2.1',
  author: {
    '@id': 'https://convertify.work/#organization',
  },
  publisher: {
    '@id': 'https://convertify.work/#organization',
  },
  isPartOf: {
    '@id': 'https://convertify.work/#website',
  },
};

export default function Home() {
  if (IS_MOBILE_BUILD) {
    return <MobileHomePage />;
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
      <WebHomePage
        latestPosts={allIndexableBlogPosts.slice(0, 6).map(({ slug, title, excerpt, category, readingTime }) => ({ slug, title, excerpt, category, readingTime }))}
      />
    </>
  );
}
