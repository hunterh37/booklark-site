// Social proof on the landing page.
// Quotes must be a tester's own words, used with their permission. `ok: false` entries do not render.
// Edit `text` to match what the tester wrote, set `name`/`role` as they agreed, then flip `ok` to true.
export type Quote = { text: string; name: string; role: string; ok: boolean };

export const quotes: Quote[] = [
  { ok: false, name: "First name L.", role: "PhD student, beta tester",
    text: "The quiz after each section is what sold me. I remember papers from a month ago now." },
  { ok: false, name: "First name L.", role: "Med student, beta tester",
    text: "I moved my whole PDF library over in an afternoon. The highlight types match how I study." },
  { ok: false, name: "First name L.", role: "Reader, beta tester",
    text: "Read aloud on the Lock Screen turned my commute into reading time." },
  { ok: false, name: "First name L.", role: "Engineer, beta tester",
    text: "Fast, quiet and it never loses my place between iPad and Mac." },
  { ok: false, name: "First name L.", role: "Law student, beta tester",
    text: "Anki export means my review cards come with me. That alone is worth it." },
  { ok: false, name: "First name L.", role: "Book club host, beta tester",
    text: "The lark asks better questions than I do at book club." },
];

