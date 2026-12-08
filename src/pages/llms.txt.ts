import { site } from "../site";
export function GET({ site: base }: { site: URL }) {
  const u = (p: string) => new URL(p, base).href;
  return new Response(`# ${site.name}

> ${site.description}

Booklark (App Store name "Booklark: PDF & Ebook Reader") is a reader and study app for iPhone, iPad and Mac by ${site.company}. Category Education. It opens PDFs, EPUBs, Word (DOCX), ODT, FB2, CBZ comics, Markdown, text, RTF, HTML and scanned pages, saves the exact reading position, offers five highlight types (Key, Method, Result, Ask, Cite) with notes, and quizzes the reader after each section with an AI tutor (cloud, or on device in Confidential mode) drawn as a linocut lark. Missed questions become spaced repetition review cards, exportable to Anki. Library syncs through the user's iCloud Drive. Reader mode reads aloud.

Privacy: documents, highlights, notes and review history stay on device and in the user's iCloud Drive. Premium voices and the cloud tutor send the text in use to Booklark servers; Confidential mode keeps everything on device. No account needed to read or study.

## Links
- [Home](${u("/")}): features and FAQ
- [App Store](${site.appStore}): download
- [Support](${u("/support")}): help, contact ${site.email}
- [Privacy](${u("/privacy")}): what is stored and where
- [Terms](${u("/terms")})
- [Full text for LLMs](${u("/llms-full.txt")})
`, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
