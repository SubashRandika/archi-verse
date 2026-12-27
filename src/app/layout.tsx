import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, National_Park, Noto_Sans_Sinhala } from "next/font/google";
import { ThemeSync } from "@/features/preferences/theme-sync";
import { PersistedStateSync } from "@/features/progress/persisted-state";
import { THEME_BOOT_SCRIPT } from "@/lib/theme";
import "./globals.css";

/*
 * Typography (ADR-0012).
 * - National Park: everything in the interface. Drawn after routed park signs, so it stays
 *   clear at label sizes. One variable file covers every weight.
 * - IBM Plex Mono: real protocol text only (HTTP lines, headers, JSON), never labels.
 */
const nationalPark = National_Park({
  variable: "--font-national-park",
  subsets: ["latin"],
  // Next.js has no size data for this font; the stack in globals.css ends in system fonts.
  adjustFontFallback: false,
});

/*
 * Sinhala text (Phase 5): National Park has no Sinhala glyphs, so Noto Sans Sinhala follows it in the
 * font stacks. Its @font-face only covers the Sinhala block (unicode-range), so browsers
 * download it only when Sinhala text is on screen; no preload.
 */
const notoSinhala = Noto_Sans_Sinhala({
  variable: "--font-noto-sinhala",
  subsets: ["sinhala"],
  weight: ["400", "500", "600", "700"],
  preload: false,
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: {
    default: "Archiverse",
    template: "%s · Archiverse",
  },
  description:
    "Learn software architecture and system design through interactive, guided 3D isometric visualizations.",
};

export const viewport: Viewport = {
  // ThemeSync updates it when the learner picks the light theme.
  themeColor: "#13241e",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // Dark by default; THEME_BOOT_SCRIPT may switch data-theme before paint, so React must not
    // treat the changed attribute as a hydration mismatch.
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${nationalPark.variable} ${plexMono.variable} ${notoSinhala.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT_SCRIPT }} />
        <noscript>
          {/* Without JavaScript the shell never becomes "ready"; show it anyway. */}
          <style>{`[data-shell]{visibility:visible!important}`}</style>
        </noscript>
      </head>
      <body className="h-full overflow-hidden">
        <PersistedStateSync />
        <ThemeSync />
        {children}
      </body>
    </html>
  );
}
