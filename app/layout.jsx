import "./globals.css";
import localFont from "next/font/local";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Floating from "@/components/layout/Floating";
import { site } from "@/data/site";
const body = localFont({
  src: [
    { path: "../public/fonts/DMSans_400Regular.ttf", weight: "400" },
    { path: "../public/fonts/DMSans_700Bold.ttf", weight: "700" },
  ],
  variable: "--font-body",
  display: "swap",
});
const display = localFont({
  src: [
    { path: "../public/fonts/CormorantGaramond_400Regular.ttf", weight: "400" },
    {
      path: "../public/fonts/CormorantGaramond_400Regular_Italic.ttf",
      weight: "400",
      style: "italic",
    },
    { path: "../public/fonts/CormorantGaramond_700Bold.ttf", weight: "700" },
  ],
  variable: "--font-display",
  display: "swap",
});
export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "SpicyVenue | Food & Catering for Every Occasion",
    template: "%s | SpicyVenue",
  },
  description:
    "Explore Indian food, corporate and hostel meal solutions, weddings and event catering with SpicyVenue.",
  icons: { icon: "/logo/icon.svg" },
};
export default function RootLayout({ children }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: site.url,
    ...(site.phone ? { telephone: site.phone } : {}),
    ...(site.email ? { email: site.email } : {}),
  };
  return (
    <html lang="en" className={`${body.variable} ${display.variable}`}>
      <body className="min-h-screen overflow-x-clip bg-white text-[#211C17] antialiased font-[family-name:var(--font-body)] selection:bg-[#FDE8E5] selection:text-[#A61920]">
        <a
          href="#main"
          className="absolute left-4 top-2 z-[100] -translate-y-20 rounded-xl bg-white p-3 focus:translate-y-0"
        >
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
          }}
        />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Floating />
      </body>
    </html>
  );
}
