// Copy shared by the /press and /marker landing variants. Same facts as pages/index.astro.
export const formats = ["PDF", "EPUB", "DOCX", "ODT", "FB2", "CBZ", "MD", "TXT", "RTF", "HTML", "JPG", "PNG", "HEIC"];

export const inks = [
  { id: "key", short: "Key", title: "Key claim", ink: "#fae073", quote: ["We hold these truths to be self-evident, that ", "all men are created equal", "."] },
  { id: "method", short: "Method", title: "Method", ink: "#8cbfff", quote: ["Governments are instituted among Men, ", "deriving their just powers from the consent of the governed", "."] },
  { id: "result", short: "Result", title: "Result", ink: "#8ceaad", quote: ["Among these are ", "Life, Liberty and the pursuit of Happiness", "."] },
  { id: "question", short: "Ask", title: "Question", ink: "#ff99ad", quote: ["Whenever any Form of Government becomes destructive of these ends, ", "it is the Right of the People to alter or to abolish it", "."] },
  { id: "cite", short: "Cite", title: "Cite later", ink: "#c9c5b8", quote: ["", "In Congress, July 4, 1776", ". The unanimous Declaration of the thirteen united States of America."] },
];

export const glance = [
  ["Now Playing", "Lock Screen, AirPods squeeze, skip by sentence."],
  ["Live Activity", "The current sentence and your question, live in the Dynamic Island."],
  ["Widgets", "Reading List, Streak and Review on Home and Lock Screen."],
  ["Controls", "Resume and Quiz me from Control Center or the Action button."],
  ["Siri", "Ask about a paper and Siri answers from your library."],
  ["Watch", "Review cards surface in the Smart Stack when they are due."],
];

export const quiz = [
  { q: "What does a decent respect to the opinions of mankind require?", a: ["That they declare the causes of the separation", "That they wait for a vote in Parliament", "That they ask the King for consent"], ok: 0 },
  { q: "Which unalienable Rights are named?", a: ["Property, Safety and Trade", "Life, Liberty and the pursuit of Happiness", "Speech, Faith and Assembly"], ok: 1 },
  { q: "Where do Governments derive their just powers?", a: ["The Laws of Nature", "The separate and equal station", "The consent of the governed"], ok: 2 },
];

export const faq = [
  ["What is Booklark?", "Booklark is a PDF and EPUB reader for iPhone, iPad and Mac. It saves your place, lets you highlight and annotate, and quizzes you on what you read with spaced repetition review cards."],
  ["Which file types does Booklark open?", "PDF, EPUB, Word (DOCX), OpenDocument (ODT), FictionBook (FB2), comic archives (CBZ), Markdown, plain text, RTF, HTML and images. Scanned pages are read with on-device text recognition."],
  ["How does the Booklark tutor work?", "After a section, the lark, the tutor, asks a few questions. Missed answers become spaced review cards. The tutor can run on our servers or, in Confidential mode, fully on your device."],
  ["Does Booklark send my text to a server?", "Your library stays on your device and in your iCloud Drive. Premium voices and the cloud tutor send the text being read or asked about to our servers. Turn on Confidential mode and nothing leaves your device."],
  ["Can Booklark read aloud?", "Yes. Reader mode reads text aloud with premium or on-device voices. Playback shows on the Lock Screen and in the Dynamic Island, and AirPods controls skip by sentence."],
  ["Does Booklark sync between devices?", "Yes. The library syncs through your iCloud Drive across iPhone, iPad and Mac, and to nearby devices."],
  ["Can I export flashcards to Anki?", "Yes. Review cards export to Anki."],
  ["Do I need an account?", "No account is needed to read, highlight or study. An account is used for premium voices and purchases."],
];
