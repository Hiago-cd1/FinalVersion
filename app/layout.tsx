import type React from "react"
import "@/app/globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { ConversionPixels } from "@/components/conversion-pixels"
import Script from "next/script"

export const metadata = {
  title: "RH Celulares - Conserto e Reparo de Celulares em Vitória da Conquista",
  description:
    "Conserto de celulares, reparo de telas, troca de baterias e venda de smartphones em Vitória da Conquista. Garantia nos serviços.",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <meta name="google-site-verification" content="PwOplEdf9ZRrtvrwK89c48Er4UT8cd4ojbkDxkPHpew" />

        {/* Google Tag Manager - Head */}
        <Script
          id="gtm-head"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-K6V349M5');
          `,
          }}
        />
      </head>
      <body>
        {/* Google Tag Manager (noscript) - Body */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-K6V349M5"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>

        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          {children}

          {/* Pixels de Conversão - Facebook Pixel já configurado */}
          <ConversionPixels
            facebookPixelId="1066338602142317"
            googleAnalyticsId={process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS_ID}
            googleAdsId={process.env.NEXT_PUBLIC_GOOGLE_ADS_ID}
            tiktokPixelId={process.env.NEXT_PUBLIC_TIKTOK_PIXEL_ID}
            linkedinPartnerId={process.env.NEXT_PUBLIC_LINKEDIN_PARTNER_ID}
          />
        </ThemeProvider>
      </body>
    </html>
  )
}
