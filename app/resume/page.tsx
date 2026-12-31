import type { Metadata } from "next";
import Image from "next/image";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Resume",
  description: "Resume of Russell Allyn, computer engineering student at Penn State.",
};

export default function Resume() {
  return (
    <div className="wrap detail resume">
      <div className="resume-head">
        <h1>Resume</h1>
        <a className="btn" href={site.resume} download>
          Download PDF
        </a>
      </div>
      <a className="resume-sheet" href={site.resume} target="_blank" rel="noopener">
        <Image
          src="/images/resume.png"
          width={1870}
          height={2420}
          alt="Russell Allyn's one-page resume. Opens the PDF, which has readable text."
          sizes="(max-width: 1000px) 100vw, 920px"
          quality={90}
          priority
        />
      </a>
      <p className="quiet">Select the page to open the PDF full size.</p>
    </div>
  );
}
