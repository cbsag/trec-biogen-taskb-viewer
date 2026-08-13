import type { Metadata } from "next";

import { SiteHeader } from "@/components/site-header";

import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "BioEvidence AI",
    template: "%s · BioEvidence AI",
  },
  description:
    "Evidence-grounded biomedical question answering with transparent PubMed citations and product-ready review workflows.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="paper" data-scroll-behavior="smooth">
      <body>
        <SiteHeader />
        {children}
        <footer className="site-footer">
          <div className="shell footer-inner">
            <div>
              <strong>BioEvidence AI</strong>
              <span>Evidence-grounded biomedical question answering</span>
            </div>
            <p>
              Built by Ganesh Chandrasekar. The public preview uses
              PubMed-linked evidence outputs while the live QA backend is being
              prepared.
              <span>For exploration only, not clinical guidance.</span>
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
