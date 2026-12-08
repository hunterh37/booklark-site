// Answer-engine copy: one source for /compare, its FAQPage schema and llms.txt.
// Claims match notes/FEATURES.md. No competitor names.
export const rows: [string, string, string, string][] = [
  // feature, Booklark, typical text-to-speech app, typical PDF reader
  ["Reads PDF, EPUB, DOCX, ODT, FB2, CBZ, Markdown, HTML", "Yes", "Some formats", "PDF only"],
  ["Scanned pages to searchable text (on device)", "Yes", "Some", "Some"],
  ["Neural voices that work offline", "Yes, Kokoro on device", "Mostly cloud", "No"],
  ["Word-by-word highlight while reading aloud", "Yes", "Yes", "No"],
  ["Skips references, footnotes and equations", "Yes", "No", "No"],
  ["Speed 1x to 3x, sleep timer, 30 s skip", "Yes", "Yes", "No"],
  ["Highlight the spoken sentence from the Lock Screen", "Yes", "No", "No"],
  ["Five highlight types with notes", "Yes", "Basic", "Basic"],
  ["Quiz after each section", "Yes", "No", "No"],
  ["Spaced repetition cards with Anki export", "Yes", "No", "No"],
  ["Paper to two or three host podcast", "Yes", "No", "No"],
  ["Fully on-device mode", "Yes, Confidential mode", "No", "Yes"],
  ["Sync through your own iCloud Drive", "Yes", "Vendor account", "Varies"],
  ["Account needed to read", "No", "Yes", "No"],
];
export const faq: [string, string][] = [
  ["What is the best app to listen to research papers on iPhone?", "Booklark reads PDFs aloud with on-device neural voices, highlights each word as it plays and skips references, footnotes and equations, so a paper sounds like prose. It runs on iPhone, iPad and Mac."],
  ["Can Booklark read PDFs aloud offline?", "Yes. Eight Kokoro voices ship inside the app and run on device, so playback works in airplane mode from the first play."],
  ["Does Booklark read scanned PDFs?", "Yes. Image-only PDFs and camera scans go through on-device text recognition first, then read aloud like any other page."],
  ["Is Booklark good for ADHD readers?", "Booklark pairs listening with following along: each word lights as it is spoken, a line focus ruler dims the rest of the page, and short quizzes after each section check what stuck."],
  ["How is Booklark different from a text-to-speech app?", "A text-to-speech app stops at audio. Booklark also highlights, quizzes you after each section and turns missed answers into spaced review cards you can export to Anki."],
  ["How much does Booklark cost?", "Reading, highlighting and a weekly allowance of read-aloud minutes are free. Booklark Plus is $9.99 a month."],
  ["Which languages can Booklark read aloud?", "English voices are bundled. Spanish, French, Japanese and Mandarin voices download on first use, and the voice follows the page language."],
];
