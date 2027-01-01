import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import Link from "next/link";
import { ContactMenu } from "@/components/ContactMenu";
import { site, siteUrl } from "@/lib/site";
import "./globals.css";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "./" },
  title: { default: `${site.name}, computer engineering`, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: {
    title: site.name,
    description: site.description,
    type: "website",
    images: [{ url: "/images/audio-pcb.jpg", width: 1350, height: 807 }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#0c4a33" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={archivo.variable}>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <header className="bar">
          <div className="wrap bar-in">
            <Link href="/" className="bar-name">
              {site.name}
            </Link>
            <nav aria-label="Main">
              <Link href="/#projects">Projects</Link>
              <Link href="/#experience">Experience</Link>
              <Link href="/resume">Resume</Link>
              <ContactMenu />
            </nav>
          </div>
        </header>
        <main id="main">{children}</main>
        <footer className="foot" id="contact">
          <div className="wrap">
            <h2>Get in touch</h2>
            <p>I’m looking for a summer 2027 internship in hardware, power, embedded or AI.</p>
            <a className="foot-mail" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            <ul>
              <li>
                <a href={site.linkedin}>LinkedIn</a>
              </li>
              <li>
                <a href={site.github}>GitHub</a>
              </li>
              <li>
                <Link href="/resume">Resume</Link>
              </li>
            </ul>
          </div>
        </footer>
      </body>
    </html>
  );
}
