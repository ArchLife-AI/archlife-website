import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from 'react-router';

import { Analytics } from '@vercel/analytics/react';
import '@fontsource/inter/latin-300.css';
import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-500.css';
import '@fontsource/cormorant-garamond/latin-300.css';
import '@fontsource/cormorant-garamond/latin-400.css';
import '@fontsource/cormorant-garamond/latin-300-italic.css';
import '@fontsource/cormorant-garamond/latin-400-italic.css';
import './global.css';

const PUBLIC_CANONICAL_PATHS = [
  '/',
  '/about',
  '/articles',
  '/articles/four-gaps',
  '/articles/delhi-declaration',
  '/articles/nhrp-draft',
  '/articles/limits-of-optimization',
  '/articles/institutional-memory',
  '/articles/notice-hold-heal-release',
  '/articles/rhythm-of-infrastructure',
  '/articles/intelligence-as-care',
  '/articles/fragmented-clinic',
  '/book',
  '/canon',
  '/contact',
  '/dental-labs',
  '/healthcare',
  '/governance',
  '/institutional-mirror',
  '/manthan',
  '/medevolv',
  '/privacy',
  '/sensorium',
  '/solaeimara',
  '/terms',
  '/manifesto',
  '/canon/architecture-of-return',
  '/canon/ascent-without-feedback',
  '/canon/before-notice',
  '/canon/dialectical-self',
  '/canon/elder-brother-problem',
  '/canon/icarus',
  '/canon/labour-of-becoming-real',
  '/canon/machine-constitution',
  '/canon/spirituality-as-an-abstract-boat',
  '/canon/ubermensch-and-aniruddha',
  '/canon/when-intelligence-becomes-a-utility',
];

function useCanonicalHref() {
  const pathname =
    typeof window !== 'undefined' ? window.location.pathname : '';
  const normalizedPath =
    pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  if (!PUBLIC_CANONICAL_PATHS.includes(normalizedPath)) return null;
  return `https://archlife.in${normalizedPath === '/' ? '/' : normalizedPath}`;
}

export function Layout({ children }: { children: React.ReactNode }) {
  const canonicalHref = useCanonicalHref();
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>ArchLife | Healthcare AI Governance and Operations</title>
        <meta
          name="description"
          content="ArchLife builds governance and operating systems for healthcare AI and high-strain institutions, spanning live prototypes, operational engagements, and research foundations."
        />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="ArchLife" />
        <meta
          property="og:title"
          content="ArchLife | Healthcare AI Governance and Operations"
        />
        <meta
          property="og:description"
          content="ArchLife builds governance and operating systems for healthcare AI and high-strain institutions, spanning live prototypes, operational engagements, and research foundations."
        />
        <meta property="og:image" content="https://archlife.in/logo.webp" />
        <meta name="twitter:card" content="summary" />
        <Meta />
        {canonicalHref && <link rel="canonical" href={canonicalHref} />}
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
        <Analytics />
      </body>
    </html>
  );
}

export function HydrateFallback() {
  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'var(--bg, #0d0f12)',
        color: 'var(--ink, #f3efe7)',
      }}
      aria-busy="true"
    />
  );
}

export default function App() {
  return <Outlet />;
}