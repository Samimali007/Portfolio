import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import { GENERAL_INFO, SITE_URL, SOCIAL_LINKS } from '@/lib/data';
import type { Metadata } from 'next';
import { Anton, Roboto_Flex } from 'next/font/google';
import './globals.css';

const antonFont = Anton({
    weight: '400',
    subsets: ['latin'],
    variable: '--font-anton',
});

const robotoFlex = Roboto_Flex({
    subsets: ['latin'],
    variable: '--font-roboto-flex',
});

const description =
    'UI/UX designer in Bengaluru. Case studies for QuickPark, the Atria Student App and AI Agent Builder, designed in Figma.';

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: {
        default: 'Sami Mali | UI/UX Designer',
        template: '%s | Sami Mali',
    },
    description,
    openGraph: {
        type: 'website',
        siteName: 'Sami Mali',
        title: 'Sami Mali | UI/UX Designer',
        description,
    },
    twitter: { card: 'summary_large_image' },
};

const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: GENERAL_INFO.name,
    jobTitle: 'UI/UX Designer',
    url: SITE_URL,
    sameAs: SOCIAL_LINKS.map((link) => link.url),
};

export default function RootLayout({
    children,
}: Readonly<{ children: React.ReactNode }>) {
    return (
        <html lang="en">
            <body
                className={`${antonFont.variable} ${robotoFlex.variable} antialiased`}
            >
                <a
                    href="#main"
                    className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-30 focus:bg-primary focus:px-4 focus:py-3 focus:text-primary-foreground"
                >
                    Skip to content
                </a>
                <Navbar />
                <main id="main">{children}</main>
                <Footer />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
                />
            </body>
        </html>
    );
}
