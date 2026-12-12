import type { Metadata } from 'next'
import type { ReactNode } from 'react'

import { Fraunces, Inter, JetBrains_Mono } from 'next/font/google'

import { ProvidersWrapper } from '@/providers'
import { getBaseUrl } from '@/utils/Env'
import '@/styles/global.css'

// Canvas loads Fraunces 400/600 plus italic, Inter 400/500/600, JetBrains Mono 400/500
const fraunces = Fraunces({
  subsets: ['latin'],
  axes: ['opsz'],
  style: ['normal', 'italic'],
  variable: '--font-fraunces',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
})

const DESCRIPTION =
  "Lion's Share supplement blends, with every dose listed and linked to the research behind it."

export const metadata: Metadata = {
  metadataBase: new URL(getBaseUrl()),
  title: {
    default: "Lion's Share",
    template: "%s | Lion's Share",
  },
  description: DESCRIPTION,
  applicationName: "Lion's Share",
  openGraph: {
    siteName: "Lion's Share",
    title: "Lion's Share",
    description: DESCRIPTION,
    type: 'website',
  },
}

// Marks JS as available so Reveal content is only held back when it can be
// released. If React hasn't hydrated (no Reveal has mounted) after a few
// seconds, drops the mark so the animations play and the content shows.
const JS_FLAG_SCRIPT = [
  'var d=document.documentElement;',
  "d.dataset.js='1';",
  'setTimeout(function(){if(!d.dataset.hydrated)delete d.dataset.js},3000)',
].join('')

type RootLayoutProps = {
  children: ReactNode
}

const RootLayout = ({ children }: RootLayoutProps): ReactNode => {
  return (
    <html
      lang='en'
      suppressHydrationWarning
      className={`${fraunces.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: JS_FLAG_SCRIPT }} />
        <meta name='viewport' content='width=device-width, initial-scale=1' />
        <meta name='theme-color' content='#F6F1E8' />
        <link rel='icon' href='/favicon.ico' sizes='48x48' />
        <link rel='icon' href='/icon.svg' type='image/svg+xml' />
        <link
          rel='icon'
          href='/favicon-32x32.png'
          sizes='32x32'
          type='image/png'
        />
        <link
          rel='icon'
          href='/favicon-16x16.png'
          sizes='16x16'
          type='image/png'
        />
        <link rel='apple-touch-icon' href='/apple-touch-icon.png' />
        <link rel='manifest' href='/site.webmanifest' />
      </head>
      <body className='font-sans antialiased'>
        <ProvidersWrapper>{children}</ProvidersWrapper>
      </body>
    </html>
  )
}

export default RootLayout
