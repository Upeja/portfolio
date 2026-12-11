import type { Metadata, Viewport } from "next";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/newsreader";
import "@fontsource-variable/sora";
import "./globals.css";

export const metadata: Metadata = {
  title: "Upeja Perera | Full Stack Developer",
  description:
    "Portfolio of Upeja Perera, a full stack developer and Senior PR Tech Lead in Colombo, Sri Lanka. Web platforms, machine learning and technical leadership.",
};

// Tints the mobile browser's address bar to match the page
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f1f5f8" },
    { media: "(prefers-color-scheme: dark)", color: "#09131e" },
  ],
};

const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(!t){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.dataset.theme=t}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
