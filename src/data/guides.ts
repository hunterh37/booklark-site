// SEO intent pages at /<slug>. Booklark claims come only from notes/FEATURES.md.
// Competitor facts only as stated on their own public pages (checked 2026-12-13).
export type Section = { h: string; p?: string[]; steps?: string[]; list?: string[]; table?: { head: string[]; rows: string[][] }; note?: string };
export type Guide = { slug: string; title: string; h1: string; description: string; kicker: string; lede: string; sections: Section[]; faq: [string, string][] };

export const guides: Guide[] = [
  {
    slug: "read-pdf-aloud-iphone",
    title: "How to read a PDF aloud on iPhone, with word highlighting",
    h1: "How to read a PDF aloud on iPhone",
    description: "Two ways to have your iPhone read a PDF out loud: the free built-in Speak Screen, and Booklark, which highlights each word, works offline and skips footnotes.",
    kicker: "Guide",
    lede: "Your iPhone can already read a PDF out loud. Whether that is enough depends on the PDF. Here is the free built-in way, where it runs out, and how Booklark handles long documents, scanned pages and listening with the screen off.",
    sections: [
      {
        h: "The free way: Speak Screen",
        p: [
          "Every iPhone has Speak Screen. Apple's iPhone User Guide puts it under Settings > Accessibility > Read & Speak. Once it is on, open your PDF in Files or Books and swipe down with two fingers from the top of the screen. The iPhone reads what is on screen, and Apple lets you customize how spoken text is highlighted.",
          "Speak Selection is the second option in the same menu. Select a paragraph and tap Speak. Both are free, need no download, and are a fine choice for a one-page form or a short handout.",
        ],
        steps: [
          "Open Settings > Accessibility > Read & Speak.",
          "Turn on Speak Screen (and Speak Selection if you want it).",
          "Open the PDF and swipe down with two fingers from the top edge.",
          "Use the small controller that appears to pause or change speed.",
        ],
      },
      {
        h: "Where the built-in reader runs out",
        p: [
          "Speak Screen reads the screen, so the screen has to stay on. A 300-page textbook or a 40-page research paper raises a few problems. Page numbers, running headers, footnote markers and reference lists all get read out. A scanned PDF that is really a stack of photos has no text to read. If you close the app or lock the phone, picking up again at the exact word takes some hunting.",
          "None of that matters for a receipt. It matters a lot for coursework, a contract or a book you want to finish on a commute. Most people install a dedicated reader for exactly these cases.",
        ],
      },
      {
        h: "Reading a PDF aloud with Booklark",
        p: [
          "Booklark is a PDF and ebook reader for iPhone, iPad and Mac that reads documents aloud. Import the PDF, press Play, and each word lights up as it is spoken, so you can follow along or look away.",
        ],
        steps: [
          "Download Booklark from the App Store. It is free to download.",
          "Import the PDF from the Files picker, the share sheet in Mail or Safari, or AirDrop. On Mac, drop it on Home or press Cmd-O.",
          "Open it and press Play. Pick a voice and set the speed anywhere from 1x to 3x.",
          "Lock the phone. Narration keeps playing in the background, with Lock Screen and Now Playing controls, 30-second skip and AirPlay.",
        ],
      },
      {
        h: "What makes a PDF sound like a book",
        list: [
          "Word-by-word highlight that follows the voice, in page view or in reader mode, which reflows the PDF into clean text blocks.",
          "References, footnotes and equations are skipped, and citation numbers like [19] are left out by default, so a paper reads like prose.",
          "OCR repair cleans up broken text before it is spoken.",
          "Scanned PDFs and image-only pages go through on-device text recognition first. You can also scan paper pages with the camera and get a searchable PDF.",
          "Eight Kokoro neural voices ship inside the app and run on the device, so the first play works in airplane mode.",
          "Sleep timer at 15, 30 or 60 minutes or the end of the chapter, plus sentence skip and a scrubber with a time estimate.",
          "Word-exact resume: close the app, come back days later, and narration picks up at the word where it stopped.",
          "A pronunciation dictionary for names and terms the voice gets wrong, set for one book or all of them.",
        ],
      },
      {
        h: "Reading-heavy extras",
        p: [
          "If the PDF is something you need to remember, Booklark can quiz you every few pages. Questions are checked against the PDF text, and missed ones become spaced-repetition review cards that you can export to Anki. Highlights come in five tagged colors with notes, and you can export the marked-up PDF.",
          "If you do not want text to leave the device, Confidential mode keeps text and audio local and blocks cloud sources. Your library syncs through your own iCloud Drive across iPhone, iPad and Mac.",
        ],
      },
      {
        h: "Which option to use",
        list: [
          "Short PDF, one-time read: Speak Screen. It is free and already on your phone.",
          "Long PDFs, scanned pages, papers with footnotes, or listening with the screen off: a dedicated reader such as Booklark.",
          "Heavy daily listening: the free plan includes 60 minutes of read-aloud a week. Booklark Plus, $9.99 a month, raises that to 1,200 minutes a week.",
        ],
      },
    ],
    faq: [
      ["How do I get my iPhone to read a PDF out loud for free?", "Turn on Speak Screen in Settings > Accessibility > Read & Speak, open the PDF, and swipe down with two fingers from the top of the screen. It is built into iOS."],
      ["Can my iPhone read a PDF aloud with the screen off?", "Speak Screen reads what is on screen. Booklark keeps narrating in the background with the phone locked, with Lock Screen controls, 30-second skip and a sleep timer."],
      ["Does Booklark highlight words as it reads?", "Yes. Each word lights up as it is spoken, in page view and in reader mode."],
      ["Can Booklark read scanned PDFs?", "Yes. Image-only PDFs and camera scans go through on-device text recognition, then read aloud like any other page."],
      ["Does it work offline?", "Yes. Eight Kokoro voices are bundled and run on the device, so playback works without Wi-Fi from the first play."],
      ["Is Booklark free?", "It is free to download, and the free plan includes 60 minutes of read-aloud a week. One optional plan, Booklark Plus, is $9.99 a month."],
    ],
  },
  {
    slug: "speechify-alternatives",
    title: "Speechify alternatives for iPhone, iPad and Mac (2026)",
    h1: "Speechify alternatives for iPhone, iPad and Mac",
    description: "An honest look at Speechify alternatives: Booklark, Voice Dream Reader, NaturalReader, ElevenReader and Apple's free Speak Screen. Offline voices, formats, free plans.",
    kicker: "Compare",
    lede: "Speechify is one of the best-known text-to-speech apps, and for many people it is the right one. If you want offline voices, a different price, or a reader built around books and PDFs, here are the alternatives worth trying, with facts taken from each maker's own pages.",
    sections: [
      {
        h: "What Speechify offers",
        p: [
          "Here is the starting point, according to Speechify's pricing page (checked December 2026). The free plan lets you listen to any text, document or web page with 10 standard voices, at up to 1.5x speed, with up to 5 file uploads. Premium is listed at $29 a month or $139 billed yearly. It adds 400+ AI voices in 60+ languages and speeds up to 4.5x. Speechify has apps for iPhone and iPad, Android, Mac, Windows, the web, and Chrome and Edge extensions, and it highlights words as it reads.",
          "That breadth is its strength. If you want one service across a Windows laptop, an Android phone and a browser, Speechify is hard to replace. The alternatives below make sense when your reading lives mostly on Apple devices, when you want to listen without a connection, or when you want a different set of tradeoffs.",
        ],
      },
      {
        h: "Side by side",
        table: {
          head: ["", "Booklark", "Voice Dream Reader", "NaturalReader", "ElevenReader", "Speak Screen (iOS)"],
          rows: [
            ["Platforms", "iPhone, iPad, Mac, Apple Watch", "iOS (App Store)", "iOS, Android, web, Chrome", "iOS, Android, web, Chrome", "Built into iPhone and iPad"],
            ["Offline voices", "Yes, 8 Kokoro voices bundled", "Yes, all voices", "Offline mode in mobile apps", "Not stated", "Yes, system voices"],
            ["Word highlight", "Yes", "Yes", "Not stated on home page", "Not stated", "Customizable highlight"],
            ["PDF, EPUB", "Both, plus DOCX, MOBI, FB2, CBZ and more", "Both, plus Word, PowerPoint, RTF", "PDF, Word, ePub, web pages", "PDF, DOCX, EPUB, Markdown, TXT", "Whatever is on screen"],
            ["Scanned pages (OCR)", "Yes, on device", "Yes, scanned PDFs", "Camera scanner", "Not stated", "No"],
            ["Free option", "Free download, 60 min read-aloud a week", "Subscription required, free trial", "Free forever plan", "10 hours a month free", "Free"],
          ],
        },
        note: "Competitor details as stated on each maker's website or App Store page, December 2026. Check their pages for current plans and prices.",
      },
      {
        h: "Booklark",
        p: [
          "Booklark is a PDF and ebook reader that reads aloud. Eight Kokoro neural voices ship inside the app and run on the device, so playback works in airplane mode from the first play. English is bundled. Spanish, French, Japanese and Mandarin voices download on first use. Each word lights up as it is spoken. Speed goes from 1x to 3x, and there is a sleep timer, 30-second skip, Lock Screen controls and word-exact resume.",
          "It opens PDF, EPUB, DOCX, ODT, FB2, DRM-free MOBI and AZW, CBZ, Markdown and HTML. It also reads web articles by URL and scans paper pages with the camera. Scanned and image-only PDFs go through on-device text recognition. For papers and textbooks it skips references, footnotes and equations, and it can quiz you every few pages. Missed questions become review cards you can export to Anki.",
          "Pricing: free to download, with 60 minutes of read-aloud a week on the free plan. There is one optional plan, Booklark Plus, at $9.99 a month, with 1,200 minutes a week. Booklark runs on Apple devices only, so it does not replace Speechify on Windows or Android.",
        ],
      },
      {
        h: "Voice Dream Reader",
        p: [
          "A long-standing iOS reader with a loyal following among blind, low-vision and dyslexic readers. Its App Store page says all voices work offline and keep playing with the screen locked, the spoken word is highlighted, and scanned PDFs can be recognized. It handles PDF, Word, PowerPoint, RTF, Google Docs and DRM-free EPUB. The listing also says a subscription is required to use the app, with a free trial for new users.",
        ],
      },
      {
        h: "NaturalReader",
        p: [
          "NaturalReader runs in the browser, as iOS and Android apps with an offline mode, and as a Chrome extension. Its site lists a free forever plan, PDF, Word, ePub and web page support, a built-in camera scanner, and accessibility features including a dyslexia font. It is a good fit if you move between a computer browser and a phone.",
        ],
      },
      {
        h: "ElevenReader",
        p: [
          "ElevenReader comes from ElevenLabs, known for its voice models. Its site lists iOS, Android, web and Chrome, 1,000+ voices, narrators in 90+ languages, and support for PDF, DOCX, EPUB, Markdown and TXT. The free plan includes 10 hours of text to speech a month. If voice variety matters most to you, start here.",
        ],
      },
      {
        h: "Apple Speak Screen: the free one you already have",
        p: [
          "Before installing anything, try what is built in. Turn on Speak Screen under Settings > Accessibility > Read & Speak, then swipe down with two fingers from the top of any screen. It reads what is visible, with a highlight style you can customize. For short documents it may be all you need. It is not built for long books, scanned pages or listening with the screen off.",
        ],
      },
      {
        h: "How to choose",
        list: [
          "You use Windows, Android and a browser as well as Apple devices: stay with Speechify, or try NaturalReader or ElevenReader.",
          "You want the most voice choices and languages: ElevenReader or Speechify Premium.",
          "You read mostly PDFs and books on iPhone, iPad and Mac and want offline voices and a free tier: try Booklark.",
          "You want a long-established iOS reader with deep accessibility settings: Voice Dream Reader.",
          "You only need a page read now and then: Speak Screen.",
        ],
        p: ["Most of these are free to try, so the quickest test is to load the same PDF into two or three and listen to a page in each."],
      },
    ],
    faq: [
      ["What is a good free alternative to Speechify on iPhone?", "Apple's Speak Screen is free and built in. Booklark is free to download, with 60 minutes of offline read-aloud a week. NaturalReader and ElevenReader also list free plans on their websites."],
      ["Which Speechify alternative works offline?", "Booklark bundles eight Kokoro voices that run on the device. Voice Dream Reader says all of its voices work offline. NaturalReader lists an offline mode in its mobile apps."],
      ["Is Booklark cheaper than Speechify?", "Booklark is free to download, and its one optional plan, Booklark Plus, is $9.99 a month. Speechify's pricing page lists Premium at $29 a month or $139 a year."],
      ["Does Booklark work on Windows or Android?", "No. Booklark runs on iPhone, iPad, Mac and Apple Watch."],
      ["Can these apps read EPUB books?", "Booklark, Voice Dream Reader, NaturalReader and ElevenReader all list EPUB support. Booklark and Voice Dream Reader note DRM-free books."],
    ],
  },
  {
    slug: "text-to-speech-for-dyslexia",
    title: "Text to speech for dyslexia on iPhone, iPad and Mac",
    h1: "Text to speech for dyslexia",
    description: "How dyslexic readers use text to speech on iPhone, iPad and Mac: word highlighting, line focus, readable fonts and offline voices, with free options to start.",
    kicker: "Accessibility",
    lede: "For many dyslexic readers, hearing the words while seeing them lit on the page turns a slow, tiring read into one they can finish. This guide covers what helps, what is free, and how Booklark is set up for it, without overpromising.",
    sections: [
      {
        h: "Why listening helps",
        p: [
          "Dyslexia mostly affects decoding: turning letters into sounds quickly and accurately. Understanding is often fine, sometimes strong. Text to speech takes over the decoding so attention can go to meaning. That is why schools and universities commonly list read-aloud software among assistive technology accommodations.",
          "Listening alone works for a novel on a walk. For study, most people do better following along: the voice reads, the current word is highlighted, and the eye tracks it. That pairing of sound and sight is the feature to look for first.",
        ],
      },
      {
        h: "What to look for in a reader",
        list: [
          "Word-by-word highlighting that stays in sync with the voice.",
          "A natural voice you can stand for an hour, with adjustable speed. Many people start slow and speed up over weeks.",
          "Control over the page: font, size, letter and line spacing, margins and background color.",
          "A way to cut visual clutter, such as a reading ruler that dims everything except the current lines.",
          "Your own material: PDFs from class, ebooks, worksheets photographed with the camera.",
          "Picking up exactly where you stopped, so a lost place does not mean starting over.",
        ],
      },
      {
        h: "Start free with what you have",
        p: [
          "iPhone, iPad and Mac include Speak Screen and Speak Selection. On iPhone, Apple's guide puts them under Settings > Accessibility > Read & Speak. Swipe down with two fingers from the top of the screen to hear the whole page, or select text and tap Speak. You can customize the highlight style. It is free and a good first test of whether listening helps you.",
        ],
      },
      {
        h: "How Booklark supports dyslexic readers",
        p: [
          "Booklark is a PDF and ebook reader for iPhone, iPad and Mac that reads aloud. These are the parts that matter for dyslexia:",
        ],
        list: [
          "Word-follow highlight: each word lights up as it is spoken, in page view or in reader mode.",
          "Reader mode reflows a PDF into clean text you can restyle.",
          "11 typefaces, including Atkinson Hyperlegible and OpenDyslexic, plus size, bold, letter spacing, line spacing, margins, line width, alignment and 7 color themes, with a live preview.",
          "Line focus ruler: dims the page outside 1 to 5 lines. You can drag it, and VoiceOver can adjust it.",
          "Eight Kokoro neural voices on the device, speed from 1x to 3x, sentence skip and 30-second skip.",
          "Scan worksheets or book pages with the camera. Text recognition runs on the device, then the page reads aloud.",
          "Define and Explain on any selected word or passage.",
          "A pronunciation dictionary for names and terms the voice gets wrong.",
          "Word-exact resume, plus a resume banner showing where you left off.",
          "Dynamic Type and VoiceOver labels in the listening controls.",
        ],
      },
      {
        h: "A note on dyslexia fonts",
        p: [
          "Booklark includes OpenDyslexic because some readers like it. The research on special dyslexia fonts is mixed, and a font alone should not be expected to fix reading difficulty. What tends to help more is control: larger text, more spacing, shorter lines, a comfortable background and less on screen at once. Try a few combinations with the preview, keep what feels easier, and pair it with listening.",
        ],
      },
      {
        h: "A simple routine that works",
        steps: [
          "Import a chapter or class PDF, or scan the pages with the camera.",
          "Switch to reader mode. Pick a typeface and spacing that feel calm, and choose a theme.",
          "Turn on the line focus ruler at two or three lines.",
          "Press Play at a comfortable speed and follow the highlighted word.",
          "When a word trips you up, select it and use Define, or add it to the pronunciation dictionary.",
          "Use the quiz every few pages to check what stuck. Missed questions come back as review cards.",
        ],
      },
      {
        h: "Cost",
        p: [
          "Booklark is free to download. The free plan includes 60 minutes of read-aloud a week. If you listen most days, Booklark Plus is $9.99 a month and raises that to 1,200 minutes a week. Reading, the font and spacing settings and the focus ruler work without listening time.",
        ],
      },
    ],
    faq: [
      ["Does text to speech help with dyslexia?", "For many dyslexic readers it does. Listening takes over decoding so attention goes to meaning, and following a highlighted word on the page links sound and print. It is a support, not a cure."],
      ["Is there free text to speech for dyslexia on iPhone?", "Yes. Speak Screen and Speak Selection are built in under Settings > Accessibility > Read & Speak. Booklark is also free to download, with 60 minutes of read-aloud a week."],
      ["Does Booklark have a dyslexia font?", "Yes. OpenDyslexic and Atkinson Hyperlegible are among its 11 typefaces, with adjustable size, spacing, margins and themes."],
      ["What is a line focus ruler?", "A band that keeps 1 to 5 lines bright and dims the rest of the page, so the eye has less to track. In Booklark you can drag it, and VoiceOver can adjust it."],
      ["Can Booklark read photos of worksheets?", "Yes. Scan pages with the camera. Text recognition runs on the device, and the page then reads aloud with word highlighting."],
    ],
  },
  {
    slug: "listen-to-epub-on-iphone",
    title: "How to listen to EPUB books on iPhone, offline",
    h1: "How to listen to EPUB books on iPhone",
    description: "Turn any DRM-free EPUB into an audiobook on iPhone, iPad or Mac: offline neural voices, word highlighting, sleep timer and exact resume. Where to find free EPUBs too.",
    kicker: "Guide",
    lede: "Most ebooks have no audiobook edition, and many that do cost more than the book. If you have the EPUB, your iPhone can read it to you. Here is how to do it well: offline, with the words highlighted, and picking up where you stopped.",
    sections: [
      {
        h: "First, check the file",
        p: [
          "EPUB is the open ebook format used by Project Gutenberg, Standard Ebooks, many publishers and Calibre libraries. Any read-aloud app needs the text, so the file must be DRM-free. Books bought in some stores are locked to that store's app and cannot be opened elsewhere. Public domain classics, many indie titles and books you exported yourself are usually DRM-free.",
          "Booklark tells you plainly when a file is protected. It rejects DRM files with a message instead of failing silently.",
        ],
      },
      {
        h: "The quick free way",
        p: [
          "Speak Screen is built into iOS. Turn it on under Settings > Accessibility > Read & Speak, open the book, and swipe down with two fingers from the top of the screen. It reads the visible page. It works for a chapter here and there. For whole books it is limited: the screen has to stay on, and there is no sleep timer or chapter-aware resume.",
        ],
      },
      {
        h: "Listen to an EPUB with Booklark",
        steps: [
          "Download Booklark from the App Store. It is free to download.",
          "Import the EPUB from Files, AirDrop or the share sheet. On Mac, drop it onto Home.",
          "The book opens in reader mode, typeset as a clean, restyleable page.",
          "Press Play. Pick one of eight bundled voices and a speed from 1x to 3x.",
          "Lock the phone and put it in your pocket. Narration continues in the background with Lock Screen controls, chapter skip and AirPlay.",
        ],
      },
      {
        h: "Built for whole books",
        list: [
          "Offline from the first play: eight Kokoro neural voices ship inside the app and run on the device. No Wi-Fi on a plane or underground, no problem.",
          "Read it tonight: one tap in the book menu renders the whole book to audio in your current voice and speed, in the background while charging. A moon badge appears once every chunk is on disk.",
          "Word-follow highlight, so you can switch between listening and reading at any moment.",
          "Sleep timer at 15, 30 or 60 minutes or the end of the chapter, with a chime when it ends.",
          "Word-exact resume across launches. Handoff picks up on your iPad or Mac at the same page and word.",
          "Up Next and Play all: queue several books or articles and narration moves from one to the next.",
          "Soundscapes under the voice: 10 music styles and 10 field-recorded surroundings, each with its own level.",
          "A pronunciation dictionary for character names and invented words, per book or for all books.",
          "Multilingual voices: English is bundled. Spanish, French, Japanese and Mandarin download on first use, and the voice follows the page language.",
        ],
      },
      {
        h: "Where to get free EPUBs",
        p: [
          "Booklark can browse OPDS catalogs directly: Project Gutenberg, Standard Ebooks, a Calibre content server, or any OPDS 1 or 2 feed. Search, download, and the book lands in your library. Explore also searches Gutenberg, Standard Ebooks, Open Library, Internet Archive and the Library of Congress.",
          "If you keep your books in Calibre, point Booklark at your Calibre content server and pull them over. DRM-free MOBI, AZW and AZW3 files also open, as do FB2 and DOCX.",
        ],
      },
      {
        h: "Tips for a better listen",
        list: [
          "Start at 1.1x or 1.2x. Most listeners settle faster than they expect once the voice is familiar.",
          "Try the Medium and Large voice models in Voice settings if you want a different sound. They download once and then run on the device.",
          "Use the end-of-chapter sleep timer at night, so you stop at a natural break.",
          "Highlight from the Lock Screen: the bookmark command marks the sentence being spoken, so you can find it later.",
        ],
      },
      {
        h: "Cost",
        p: [
          "Booklark is free to download, and the free plan includes 60 minutes of read-aloud a week. That covers a chapter or two. For audiobook-length listening, Booklark Plus is $9.99 a month and raises the allowance to 1,200 minutes a week. It is the only plan.",
        ],
      },
    ],
    faq: [
      ["Can iPhone read EPUB books out loud?", "Yes. Speak Screen, built into iOS, reads the visible page. A dedicated reader such as Booklark reads the whole book in the background with the phone locked, with a sleep timer and exact resume."],
      ["Can I listen to EPUBs offline?", "With Booklark, yes. Eight Kokoro voices run on the device, and Read it tonight can render a whole book to audio ahead of time."],
      ["Why won't my EPUB open?", "It is probably DRM-protected. Read-aloud apps need DRM-free files. Booklark shows a message when it rejects a protected file."],
      ["Does Booklark highlight words in EPUBs?", "Yes. Each word lights up as it is spoken, in reader mode."],
      ["Where can I find free EPUBs to listen to?", "Booklark browses Project Gutenberg, Standard Ebooks and any OPDS catalog, including your own Calibre server, and imports books directly."],
    ],
  },
  {
    slug: "read-scanned-pdf-aloud",
    title: "How to read a scanned PDF aloud on iPhone (OCR)",
    h1: "How to read a scanned PDF aloud",
    description: "Scanned PDFs and photos of pages have no text, so text to speech goes silent. Here is how on-device OCR fixes that on iPhone, iPad and Mac, and how to listen with highlighting.",
    kicker: "Guide",
    lede: "You open a course pack, an old article or a photographed handout, press read aloud, and nothing happens. The PDF is just pictures of pages. Here is why, and how to get it reading out loud in a minute.",
    sections: [
      {
        h: "Why scanned PDFs stay silent",
        p: [
          "A PDF made from a scanner or phone camera usually stores each page as an image. To you it looks like text, but there are no characters inside for a voice to read. Try selecting a word. If you cannot, or the whole page highlights as one block, it is an image-only PDF.",
          "The fix is optical character recognition, or OCR. OCR finds the letters in the image and turns them into real text. Then any reader can speak it, search it and let you highlight it.",
        ],
      },
      {
        h: "The free built-in route",
        p: [
          "iOS can recognize text in images with Live Text, and Speak Screen (Settings > Accessibility > Read & Speak) reads what is on screen. For a single photographed page, those two can be enough: open the image, select the recognized text, and have it spoken. For a 60-page scanned reader, page by page gets slow, and nothing remembers your place.",
        ],
      },
      {
        h: "Read a scanned PDF aloud with Booklark",
        steps: [
          "Download Booklark from the App Store. It is free to download.",
          "Import the scanned PDF from Files, Mail or AirDrop.",
          "Booklark runs text recognition on image-only pages on the device while it prepares the book. Progress shows as it works.",
          "Press Play. The voice reads the recognized text and each word lights up as it is spoken.",
          "Lock the phone if you like. Narration continues in the background.",
        ],
      },
      {
        h: "Or scan the paper yourself",
        p: [
          "If all you have is paper, scan it. Booklark's camera scanner, built on Apple's VisionKit document scanner, finds the page edges, straightens the page, runs OCR and saves a searchable PDF to your library. Scan a whole chapter in one go, then press Play.",
        ],
        list: [
          "Worksheets, handouts and printed readings for class.",
          "Library books you cannot take home: scan the pages you need.",
          "Letters, contracts and forms you want to hear rather than squint at.",
          "Old photocopied articles that never had a digital version.",
        ],
      },
      {
        h: "Why it sounds clean",
        p: [
          "OCR output is often messy: hyphenated line breaks, stray characters, headers repeated on every page. Read raw, it stumbles. Booklark runs OCR repair on the text before speaking, skips references, footnotes and equations, and leaves out citation numbers like [19] by default. You hear sentences, not page furniture.",
          "Recognized pages also support Live Text selection. That means you can highlight, add notes, search, and use Define and Explain on scanned pages just as on a born-digital PDF.",
        ],
      },
      {
        h: "Private by default",
        p: [
          "Text recognition runs on your device, and the eight bundled Kokoro voices run on your device too. For sensitive documents, Confidential mode keeps text and audio local and blocks cloud sources entirely. Your library syncs through your own iCloud Drive.",
        ],
      },
      {
        h: "Tips for better OCR",
        list: [
          "Scan in good, even light, and keep the page flat. Shadows across the gutter are the most common cause of errors.",
          "Use reader mode after OCR to reflow the text into a clean column you can resize.",
          "If the voice mispronounces a name or term again and again, add it to the pronunciation dictionary.",
          "Turn on quizzes every few pages if the reading is for a class. Questions are checked against the recognized text.",
        ],
      },
      {
        h: "Cost",
        p: [
          "Booklark is free to download. Scanning and OCR work on the free plan, which includes 60 minutes of read-aloud a week. Booklark Plus, the one optional plan, is $9.99 a month and raises read-aloud to 1,200 minutes a week.",
        ],
      },
    ],
    faq: [
      ["Why won't my PDF read aloud?", "It is probably a scanned, image-only PDF with no text inside. Run OCR first. Booklark does this on the device when you import the file."],
      ["Can iPhone read a scanned document out loud?", "Live Text and Speak Screen can handle a single page. Booklark runs OCR on whole scanned PDFs or camera scans, then reads them aloud with word highlighting."],
      ["Is the OCR done on my device?", "Yes. Booklark's text recognition on scanned and image-only PDFs runs on the device."],
      ["Can I scan a paper book and listen to it?", "Yes. Scan pages with Booklark's camera scanner. It straightens them, runs OCR, saves a searchable PDF, and reads it aloud."],
      ["Does it work offline?", "Yes. OCR and the eight bundled Kokoro voices run on the device, so scanned pages read aloud without a connection."],
    ],
  },
];
