// SEO intent pages at /<slug>. Booklark claims come only from notes/FEATURES.md.
// Competitor facts only as stated on their own public pages (checked 2026-12-13).
export type Section = { h: string; p?: string[]; steps?: string[]; list?: string[]; table?: { head: string[]; rows: string[][] }; note?: string };
export type Guide = { slug: string; title: string; h1: string; description: string; kicker: string; lede: string; sections: Section[]; faq: [string, string][]; ref?: string };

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
  {
    slug: "text-to-speech-for-adhd",
    title: "Text to speech for ADHD: how to actually finish the reading",
    h1: "Text to speech for ADHD",
    description: "How readers with ADHD use text to speech on iPhone, iPad and Mac to stay with a page: follow-along highlighting, speed, a focus ruler, quizzes and exact resume. Free options first.",
    kicker: "Accessibility",
    lede: "With ADHD, the problem is rarely understanding the page. It is staying on it. You read the same paragraph three times, drift off, and lose your place. Text to speech gives your attention something to hold onto. Here is how to set it up so it helps, starting with what is free.",
    sections: [
      {
        h: "Why listening can help you stay on the page",
        p: [
          "Silent reading asks you to supply all the momentum yourself. A voice sets the pace for you. The next word arrives whether or not your mind was about to wander. Many people with ADHD find that listening while following the highlighted word on screen keeps them in the text much longer than reading alone.",
          "It is not a treatment and it does not work the same for everyone. Some people focus better with the audio alone, on a walk or while doing something with their hands. Others need to see the words too. The setup below covers both, and most of it is free to try.",
        ],
      },
      {
        h: "What to look for",
        list: [
          "Follow-along highlighting, so your eyes have one moving target instead of a whole page.",
          "Speed control. A slightly fast voice often holds attention better than a slow one, because there is less room to drift.",
          "A way to cut clutter on the page, such as a ruler that dims everything except the current lines.",
          "Exact resume. If you stop mid-sentence and come back two days later, it should start at that word, not at the top of the chapter.",
          "Something that checks you are still with it, like a short quiz every few pages.",
          "Background playback with the screen locked, so you can move around while you listen.",
        ],
      },
      {
        h: "Start free: Speak Screen",
        p: [
          "Every iPhone and iPad has Speak Screen. Turn it on under Settings > Accessibility > Read & Speak, then swipe down with two fingers from the top of the screen. It reads what is on screen, and you can customize how spoken text is highlighted. It is a good way to find out whether listening helps you at all before installing anything.",
          "Its limits show up on long reading. It reads only what is on screen, it reads page numbers and headers along with the text, and if you get pulled away, finding your place again is up to you. That last part matters with ADHD, because a lost place is often where a reading session ends.",
        ],
      },
      {
        h: "How Booklark is set up for focus",
        p: [
          "Booklark is a PDF and ebook reader for iPhone, iPad and Mac that reads aloud. These are the parts that help most when attention wanders:",
        ],
        list: [
          "Word-follow highlight: each word lights up as it is spoken, in page view or in reader mode, so there is always one place to look.",
          "Speed from 1x to 3x, sentence skip, 30-second skip and a scrubber with a time estimate, so you can see how long is left.",
          "Line focus ruler: dims the page outside 1 to 5 lines. Drag it where you want it.",
          "Reader mode reflows a PDF into clean text, with 11 typefaces, adjustable size and spacing, and 7 color themes.",
          "Word-exact resume across launches, a resume banner on open, and a yellow marker on the last spoken word.",
          "Quiz every few pages, 1 to 5 questions, checked against the text. Missed questions come back later as review cards.",
          "Soundscapes under the voice: 10 music styles and 10 field-recorded surroundings, each with its own level, for people who focus better with background sound.",
          "Pace timer with a countdown and words per minute, for a timed reading sprint.",
          "Daily goal from 15 to 180 minutes, a streak, and a lark stamp when you reach the goal.",
        ],
      },
      {
        h: "A routine for a reading you keep putting off",
        steps: [
          "Import the PDF, ebook or article. Open it in reader mode so the page is just text.",
          "Turn on the line focus ruler at two or three lines.",
          "Set the pace timer for 15 minutes. Short sprints are easier to start than open-ended reading.",
          "Press Play at a speed a little faster than feels comfortable, around 1.2x to 1.4x, and follow the highlight.",
          "Add a soundscape at a low level if silence makes your mind wander.",
          "Let the quiz interrupt every few pages. If you miss a question, you know exactly where you drifted.",
          "Stop whenever you need to. Next time, narration picks up at the word where it stopped.",
        ],
      },
      {
        h: "Listening away from the screen",
        p: [
          "Some days, sitting still with a page is the hard part. Booklark keeps reading with the phone locked, with Lock Screen and Now Playing controls, 30-second skip and AirPlay, so you can listen while walking, cleaning or commuting. The sleep timer stops at 15, 30 or 60 minutes or the end of the chapter.",
          "If a sentence lands while your hands are busy, the Lock Screen bookmark command highlights the sentence being spoken as a key line, so you can find it later. Eight Kokoro neural voices ship inside the app and run on the device, so this works offline too.",
        ],
      },
      {
        h: "Making it stick",
        p: [
          "Getting through the reading is half of it. The quiz questions you miss turn into spaced-repetition cards, and a daily review session brings them back at the right time. You can export the cards to Anki. Highlights come in five tagged colors with notes, and Define and Explain work on any selected word or passage.",
          "If you are a student, this pairs well with our guide to listening to textbooks, which covers course packs and scanned chapters.",
        ],
      },
      {
        h: "Cost",
        p: [
          "Booklark is free to download, and the free plan includes 60 minutes of read-aloud a week. The reader, focus ruler, typefaces and themes work without a subscription. If you listen most days, Booklark Plus is $9.99 a month and raises read-aloud to 1,200 minutes a week. It is the only plan.",
        ],
      },
    ],
    faq: [
      ["Does text to speech help with ADHD?", "Many people with ADHD find it easier to stay with a text when a voice sets the pace and the current word is highlighted. It is a support, not a treatment, and it helps some people more than others. Speak Screen on iPhone is a free way to try it."],
      ["What is the best way to use text to speech with ADHD?", "Follow the highlighted word while listening, at a slightly fast speed, in short timed sessions. A focus ruler that dims the rest of the page and a quiz every few pages help catch drifting early."],
      ["Can Booklark play background sound while it reads?", "Yes. Soundscapes add one of 10 music styles and one of 10 field-recorded surroundings under the voice, each with its own volume."],
      ["What happens if I stop in the middle of a page?", "Booklark resumes at the exact word where narration stopped, even after you close the app, and shows a banner with where you left off."],
      ["Is Booklark free?", "It is free to download, and the free plan includes 60 minutes of read-aloud a week. One optional plan, Booklark Plus, is $9.99 a month."],
    ],
  },
  {
    slug: "voice-dream-reader-alternative",
    title: "Voice Dream Reader alternatives for iPhone, iPad and Mac (2026)",
    h1: "Voice Dream Reader alternatives",
    description: "Looking for a Voice Dream Reader alternative? A fair comparison of Booklark, NaturalReader, Speechify and Apple's free Speak Screen: offline voices, formats, OCR and free options.",
    kicker: "Compare",
    lede: "Voice Dream Reader has been a favorite iOS reading app for years, especially with blind, low-vision and dyslexic readers. If it no longer fits how you read or what you want to pay, here are the alternatives worth a look, with competitor facts taken from each maker's own pages.",
    sections: [
      {
        h: "What Voice Dream Reader offers",
        p: [
          "According to its App Store listing (checked December 2026), Voice Dream Reader reads PDF, plain text, Word, PowerPoint, RTF, Google Docs, web articles, Bookshare books and DRM-free EPUB, plus DAISY books and MP3 audiobooks. All voices work offline and keep playing with the screen locked. The spoken word is highlighted. It can recognize text in scanned PDFs, and its built-in scanner runs on the device for Latin-alphabet languages.",
          "It connects to Dropbox, Google Drive, iCloud Drive, Pocket and Instapaper, and it is optimized for VoiceOver, Braille and switch control. The listing says a subscription is required to use the app, with a free trial for new users, and it shows several subscription options plus premium voices sold separately. Check the listing for current prices.",
          "If you depend on Braille output, DAISY books or Bookshare, Voice Dream may still be the right tool. The alternatives below make sense when you want a different price model, newer neural voices, or extra study tools.",
        ],
      },
      {
        h: "Side by side",
        table: {
          head: ["", "Booklark", "Voice Dream Reader", "NaturalReader", "Speak Screen (iOS)"],
          rows: [
            ["Platforms", "iPhone, iPad, Mac, Apple Watch", "iPhone, iPad, Apple Watch, Vision Pro", "iOS, Android, web, Chrome extension", "Built into iPhone and iPad"],
            ["Offline voices", "Yes, 8 Kokoro neural voices bundled", "Yes, all voices", "Offline mode in mobile app", "Yes, system voices"],
            ["Word highlight", "Yes", "Yes", "Focus mode with highlighted text", "Customizable highlight"],
            ["Formats", "PDF, EPUB, DOCX, ODT, FB2, DRM-free MOBI/AZW, CBZ, Markdown, HTML, web articles", "PDF, Word, PowerPoint, RTF, Google Docs, DRM-free EPUB, DAISY, web articles", "PDF, Word, ePub, web pages", "Whatever is on screen"],
            ["Scanned pages (OCR)", "Yes, on device", "Yes, scanned PDFs and camera scanner", "OCR camera scanner", "No"],
            ["Free option", "Free download, 60 min read-aloud a week", "Subscription required, free trial", "Free forever plan", "Free"],
          ],
        },
        note: "Competitor details as stated on each maker's website or App Store page, December 2026. Check their pages for current plans and prices.",
      },
      {
        h: "Booklark",
        p: [
          "Booklark is a PDF and ebook reader that reads aloud, on iPhone, iPad and Mac. Eight Kokoro neural voices ship inside the app and run on the device, so the first play works in airplane mode. English is bundled. Spanish, French, Japanese and Mandarin voices download on first use. Larger on-device voice models can be downloaded in Voice settings.",
          "Each word lights up as it is spoken. Speed runs from 1x to 3x, with sentence skip, 30-second skip, a sleep timer, Lock Screen controls, AirPlay and word-exact resume across launches. A pronunciation dictionary fixes names and terms, for one book or all of them. Reader mode reflows PDFs into restyleable text with 11 typefaces, including Atkinson Hyperlegible and OpenDyslexic, and a line focus ruler that VoiceOver can adjust. The listening controls support Dynamic Type and VoiceOver labels.",
          "It opens PDF, EPUB, DOCX, ODT, FB2, DRM-free MOBI and AZW, CBZ, Markdown and HTML, and reads web articles by URL. Scanned PDFs go through on-device text recognition, and the camera scanner makes searchable PDFs from paper. For study it skips references, footnotes and equations, can quiz you every few pages, and turns missed questions into review cards you can export to Anki.",
          "Pricing: free to download, with 60 minutes of read-aloud a week. One optional plan, Booklark Plus, is $9.99 a month for 1,200 minutes a week. Booklark does not open DAISY books or connect to Bookshare, so readers who rely on those should keep that in mind.",
        ],
      },
      {
        h: "NaturalReader",
        p: [
          "NaturalReader runs in any browser, as iOS and Android apps, and as a Chrome extension that reads web pages from the toolbar. Its site lists a free forever plan and says the mobile app has an offline mode, an OCR camera scanner, support for PDFs, Word, ePub and web pages, and MP3 export. Its Immersive Reader adds a focus mode with highlighted text. Education licenses add features such as a dyslexia font. It suits people who switch between a computer and a phone.",
        ],
      },
      {
        h: "Speechify",
        p: [
          "Speechify is the best-known name in the category, with apps on iPhone, iPad, Android, Mac, Windows, the web and browser extensions. Its pricing page lists a free plan with standard voices and a Premium plan with many more AI voices and languages. If you need one service across Windows, Android and Apple devices, it is a strong option. Our Speechify alternatives page compares it in more detail.",
        ],
      },
      {
        h: "Apple Speak Screen",
        p: [
          "Free and built in. Turn it on under Settings > Accessibility > Read & Speak, then swipe down with two fingers from the top of the screen. It reads what is visible, with a customizable highlight. It does not manage a library, skip footnotes or remember your place in a book, but for occasional pages it costs nothing.",
        ],
      },
      {
        h: "Moving your library",
        steps: [
          "Collect the files you want to keep. DRM-free EPUBs and PDFs move between apps. Books locked to a store do not.",
          "Install Booklark and import from Files, AirDrop or the share sheet. On Mac, drop files on Home.",
          "If you use Calibre, point Booklark at your Calibre content server and pull books straight over.",
          "Add names your old voice handled well to the pronunciation dictionary.",
          "If you highlighted books in Kindle, Booklark can import My Clippings.txt and match highlights by title.",
        ],
      },
      {
        h: "How to choose",
        list: [
          "You rely on DAISY books, Bookshare or Braille-focused workflows: stay with Voice Dream Reader.",
          "You read on a browser and Android as well as iPhone: NaturalReader or Speechify.",
          "You read PDFs, textbooks and ebooks on Apple devices and want offline neural voices, OCR, quizzes and a free tier: try Booklark.",
          "You only need a page read now and then: Speak Screen.",
        ],
        p: ["The fastest test is to load the same document into two apps and listen to the same page in each."],
      },
    ],
    faq: [
      ["What is a good alternative to Voice Dream Reader?", "It depends on what you need. Booklark offers offline neural voices, OCR and study tools on iPhone, iPad and Mac with a free tier. NaturalReader covers browser, iOS and Android. Speak Screen is free and built in."],
      ["Is there a free Voice Dream Reader alternative?", "Apple's Speak Screen is free. Booklark is free to download, with 60 minutes of read-aloud a week. NaturalReader lists a free forever plan on its website."],
      ["Does Booklark work offline like Voice Dream?", "Yes. Eight Kokoro voices are bundled and run on the device, so playback works without a connection from the first play."],
      ["Can Booklark read scanned PDFs?", "Yes. Image-only pages go through on-device text recognition, and the camera scanner turns paper into searchable PDFs."],
      ["How much does Booklark cost?", "It is free to download. The one optional plan, Booklark Plus, is $9.99 a month."],
    ],
  },
  {
    slug: "listen-to-textbooks",
    title: "How to listen to your textbooks on iPhone, iPad and Mac",
    h1: "How to listen to your textbooks",
    description: "Turn textbook PDFs, course packs and scanned chapters into audio on iPhone, iPad and Mac, with word highlighting, footnotes skipped, quizzes and review cards.",
    kicker: "Study",
    lede: "Assigned reading piles up fast, and most textbooks have no audio edition. If you have the chapter as a PDF, an ebook or even on paper, your phone can read it to you. Here is how to listen to textbooks so the material actually sticks, not just passes by.",
    sections: [
      {
        h: "What you need first",
        p: [
          "To be read aloud, a textbook has to reach your device as text or as page images. Common sources are a PDF from your course site or library, a DRM-free EPUB, a scanned course pack, or the printed book itself. Digital textbooks rented through some platforms stay locked inside their own app, and a separate reader cannot open them. Use that platform's own read-aloud feature if it has one.",
          "Scanned course packs are the trickiest case. They look like text but are often just photos of pages. A reader needs OCR, text recognition, before it can speak them. Our guide to reading scanned PDFs aloud covers that in detail.",
        ],
      },
      {
        h: "The free option for a few pages",
        p: [
          "On iPhone and iPad, Speak Screen reads whatever is on screen. Turn it on under Settings > Accessibility > Read & Speak and swipe down with two fingers from the top of the screen. It is fine for a page or two. On a real textbook it reads running headers, page numbers, figure labels and footnote markers aloud, it needs the screen on, and it will not tell you where you stopped.",
        ],
      },
      {
        h: "Listen to a textbook with Booklark",
        steps: [
          "Download Booklark from the App Store. It is free to download.",
          "Import the chapter from Files, Mail, AirDrop or the share sheet. On Mac, drop it on Home or press Cmd-O. For paper, scan the pages with the camera.",
          "Booklark prepares the book, running on-device text recognition on any image-only pages.",
          "Open it and press Play. Pick a voice and a speed from 1x to 3x.",
          "Follow the highlighted word, or lock the phone and listen on the way to class.",
        ],
      },
      {
        h: "Why it sounds like a lecture, not a list of page numbers",
        list: [
          "References, footnotes and equations are skipped, and citation numbers like [19] are left out by default.",
          "OCR repair cleans broken text before it is spoken, so scanned pages do not stumble over stray characters.",
          "Reader mode reflows the page into clean text blocks, with inline figure crops and equations shown, and lets you set typeface, size and spacing.",
          "A pronunciation dictionary fixes technical terms and names the voice gets wrong, for one book or all books.",
          "Eight Kokoro neural voices run on the device, so a chapter plays in a lecture hall with no signal.",
          "Word-exact resume: stop mid-paragraph, come back tomorrow, and it starts at that word.",
        ],
      },
      {
        h: "Turn listening into studying",
        p: [
          "Listening covers ground. Testing yourself is what makes it stay. Booklark can quiz you every few pages, with 1 to 5 questions checked against the textbook's own text. You can also run Quiz this chapter from the contents panel or Quiz this book from the reader menu.",
          "Every missed question becomes a spaced-repetition card. A daily review brings cards back just before you would forget them, and each card links back to the highlighted source on the page. You can export all cards to Anki. Explain back lets you dictate an explanation in your own words and have it graded against a rubric.",
        ],
        list: [
          "Pen tray with five tagged highlighters: Key, Method, Result, Question and Cite.",
          "Lock Screen bookmark command: highlights the sentence being spoken as a key claim, without unlocking your phone.",
          "Make card from any selection or highlight.",
          "Notes on selections, exported as Markdown, or as one Obsidian note per book.",
          "Define and Explain on any word or passage, and follow-up questions that cite the page.",
          "Share an annotated PDF with your marks written as standard PDF annotations.",
        ],
      },
      {
        h: "A weekly reading routine",
        steps: [
          "Sunday: import the week's chapters and queue them with Up Next.",
          "Commute or gym: listen at 1.2x to 1.5x with the phone locked. Use the Lock Screen bookmark when something sounds important.",
          "Desk time: reopen in reader mode, review your marks and answer the chapter quiz.",
          "Every day: a short review session brings back the questions you missed.",
          "Before the exam: Quiz this book across the whole range.",
        ],
      },
      {
        h: "On iPhone, iPad and Mac",
        p: [
          "Your library syncs through your own iCloud Drive, so a chapter you start on the bus continues on your Mac. Handoff picks up at the same page and word. On iPad and Mac you can open a second document side by side, such as the textbook next to the lecture slides, and keyboard shortcuts work on Mac.",
          "If the reading is research papers rather than a textbook, the section skim sheet jumps straight to Abstract, Methods, Results, Conclusion or Figures, and Explore searches arXiv, OpenAlex and Europe PMC.",
        ],
      },
      {
        h: "Cost",
        p: [
          "Booklark is free to download. The free plan includes 60 minutes of read-aloud a week, enough for a chapter or two. For a full course load, Booklark Plus is $9.99 a month and raises read-aloud to 1,200 minutes a week. It is the only plan.",
        ],
      },
    ],
    faq: [
      ["Can I listen to my textbooks on my phone?", "Yes, if you have the textbook as a PDF, a DRM-free ebook, or on paper you can scan. Booklark reads it aloud with word highlighting on iPhone, iPad and Mac."],
      ["Will it read the footnotes and page numbers?", "Booklark skips references, footnotes and equations, and leaves out citation numbers like [19] by default, so the chapter reads like prose."],
      ["Can it read a scanned course pack?", "Yes. Image-only pages go through on-device text recognition when you import the file, then read aloud like any other page."],
      ["Can I listen to a rented e-textbook?", "Usually not in another app. Textbooks locked to a rental platform only open in that platform's app. Booklark needs PDF, DRM-free EPUB or similar files, or a scan of the pages."],
      ["Does Booklark help me remember what I listened to?", "Yes. It can quiz you every few pages, turn missed questions into spaced-repetition cards, and export them to Anki."],
      ["Is Booklark free for students?", "Booklark is free to download for everyone, with 60 minutes of read-aloud a week. Booklark Plus is $9.99 a month."],
    ],
  },
  {
    slug: "read-articles-aloud-iphone",
    title: "How to have articles read aloud on iPhone (Safari, Substack, Medium)",
    h1: "How to have articles read aloud on iPhone",
    description: "Listen to web articles, newsletters and long reads on iPhone: Safari's built-in Listen to Page, and Booklark for a saved, offline, highlighted queue of articles.",
    kicker: "Guide",
    lede: "Long reads pile up in open tabs and inboxes. Listening turns a commute or a walk into the time you finally get through them. Here is the free built-in way to have an article read aloud on iPhone, and how to build a proper listening queue when one article at a time is not enough.",
    sections: [
      {
        h: "The free way: Listen to Page in Safari",
        p: [
          "Safari on iPhone can read a web page out loud. Open the article, tap the page menu button next to the address bar, and choose Listen to Page. Safari reads the article and shows playback controls. It arrived in iOS 17, and nothing needs to be installed.",
          "Speak Screen also works in any app, including newsletter emails. Turn it on under Settings > Accessibility > Read & Speak, then swipe down with two fingers from the top of the screen.",
        ],
        steps: [
          "Open the article in Safari.",
          "Tap the page menu button beside the address field.",
          "Tap Listen to Page.",
          "Use the same menu to pause or stop.",
        ],
      },
      {
        h: "Where it runs out",
        p: [
          "Listen to Page plays one page from one tab. There is no queue, so when the article ends you have to go back and pick the next one. It needs a connection to load the page, which rules out the subway. And the article is gone from your mind and your screen once the tab closes. There is no place to keep a highlight or a note.",
          "That is fine for a single news story. For a reading list of essays, newsletters and long features, you want the articles saved, queued, playable offline and easy to mark up.",
        ],
      },
      {
        h: "Read articles aloud with Booklark",
        p: [
          "Booklark is a PDF and ebook reader for iPhone, iPad and Mac that also reads web articles aloud. It saves each article into your library as a clean, typeset document, so it reads like a book page rather than a web page full of menus.",
        ],
        steps: [
          "Download Booklark from the App Store. It is free to download.",
          "In Safari, Mail or any app, tap Share and choose Booklark. The link goes to Read later.",
          "Or paste a URL. Booklark fetches X posts, Substack, Medium and ordinary web pages, and falls back to a reader service or the Wayback Machine when a page will not load.",
          "Open the article and press Play. Each word lights up as it is spoken.",
          "Lock the phone. Narration keeps going with Lock Screen controls, 30-second skip and AirPlay.",
        ],
      },
      {
        h: "Build a listening queue",
        list: [
          "Up Next: tap Play next in any item's menu, drag to reorder in the listen deck, then Play all to narrate across articles back to back.",
          "End-of-document continue: when an article finishes, Booklark moves on to the next unread item on the same shelf, with a five-second countdown you can cancel.",
          "Siri: say Read next article, Play my queue, or Read followed by a title.",
          "Control Center: Add Clipboard Link saves a copied URL without opening the app.",
          "Paste text: drop in text, Markdown or HTML from anywhere and it becomes a document you can listen to.",
        ],
      },
      {
        h: "Why it is nicer than reading in a tab",
        list: [
          "Offline playback: eight Kokoro neural voices ship inside the app and run on the device, so saved articles play underground or on a plane.",
          "Speed from 1x to 3x, sentence skip and a scrubber with a time estimate, so you know how long an essay will take.",
          "Highlights in five tagged colors, notes, and the Lock Screen bookmark command, which marks the sentence being spoken while your phone stays in your pocket.",
          "Reader mode with 11 typefaces, adjustable spacing and 7 themes, plus a line focus ruler.",
          "Highlights and notes export as Markdown or Obsidian notes, and they are indexed in Spotlight.",
          "Word-exact resume: an article you stopped halfway picks up at the same word, even on your iPad or Mac.",
          "Soundscapes under the voice, if you like a little background music or rain while you listen.",
        ],
      },
      {
        h: "Newsletters and paywalled sites",
        p: [
          "For a Substack or other newsletter, paste the post URL or share it from Mail. If a site's page will not come through, open the article where you can read it, select the text, and paste it into Booklark. It is typeset and read aloud the same way.",
          "Long PDFs and reports work too. See our guide to reading a PDF aloud on iPhone for the details.",
        ],
      },
      {
        h: "Private when you want it",
        p: [
          "The voices run on your device, so the article text does not have to go to a speech server to be read. Confidential mode keeps text and audio local and blocks cloud sources entirely. Your library syncs through your own iCloud Drive.",
        ],
      },
      {
        h: "Cost",
        p: [
          "Safari's Listen to Page is free. Booklark is free to download, and its free plan includes 60 minutes of read-aloud a week, which covers several long reads. Booklark Plus, the one optional plan, is $9.99 a month and raises read-aloud to 1,200 minutes a week.",
        ],
      },
    ],
    faq: [
      ["How do I get my iPhone to read an article out loud?", "In Safari, open the article, tap the page menu button next to the address bar, and choose Listen to Page. For a saved queue of articles that plays offline, use a reader app such as Booklark."],
      ["Can I listen to Substack and Medium posts?", "Yes. Booklark fetches Substack, Medium and X posts by URL, as well as ordinary web pages, and reads them aloud with word highlighting."],
      ["Can I queue several articles?", "Yes. Use Play next and Play all in Booklark's Up Next, or let it move on to the next unread item on the shelf when an article ends."],
      ["Do saved articles play offline?", "Yes. Once an article is saved, Booklark's bundled Kokoro voices run on the device, so it plays without a connection."],
      ["Is Booklark free?", "It is free to download, with 60 minutes of read-aloud a week. One optional plan, Booklark Plus, is $9.99 a month."],
    ],
  },
  {
    slug: "naturalreader-alternative",
    title: "NaturalReader alternatives for iPhone, iPad and Mac (2026)",
    h1: "NaturalReader alternatives",
    description: "A fair look at NaturalReader alternatives for Apple devices: Booklark, Voice Dream Reader, Speechify and Apple's free Speak Screen, compared on offline voices, formats, OCR and free plans.",
    kicker: "Compare",
    lede: "NaturalReader is a well-established text-to-speech tool, widely listed by university disability services, and it works across browsers and phones. If most of your reading happens on an iPhone, iPad or Mac and you want something built around books and PDFs, here are the alternatives, with competitor facts taken from each maker's own pages.",
    sections: [
      {
        h: "What NaturalReader offers",
        p: [
          "According to NaturalReader's website (checked December 2026), it comes as a web app that runs in any browser, iOS and Android apps, and a Chrome extension that reads web pages from the toolbar. It turns text, PDFs, images, web pages and physical books into audio. The mobile app reads PDFs, Word documents, ePub and web pages, has an offline mode and an OCR camera scanner, and can export MP3. Its Immersive Reader has a focus mode with highlighted text and synchronized audio.",
          "The site lists a free forever plan along with Personal, Commercial and EDU plans. EDU licenses cover groups or whole schools and add features such as a dyslexia font and a shared library for course documents. Check NaturalReader's site for current prices.",
          "Its strength is reach. If you need the same tool on a Windows laptop, a Chromebook and a phone, or your school already provides a license, NaturalReader is a sensible choice.",
        ],
      },
      {
        h: "Side by side",
        table: {
          head: ["", "Booklark", "NaturalReader", "Voice Dream Reader", "Speak Screen (iOS)"],
          rows: [
            ["Platforms", "iPhone, iPad, Mac, Apple Watch", "Web, iOS, Android, Chrome extension", "iPhone, iPad, Apple Watch, Vision Pro", "Built into iPhone and iPad"],
            ["Offline voices", "Yes, 8 Kokoro neural voices bundled", "Offline mode in mobile app", "Yes, all voices", "Yes, system voices"],
            ["Word highlight", "Yes", "Focus mode with highlighted text", "Yes", "Customizable highlight"],
            ["Formats", "PDF, EPUB, DOCX, ODT, FB2, DRM-free MOBI/AZW, CBZ, Markdown, HTML, web articles", "PDF, Word, ePub, web pages, images", "PDF, Word, PowerPoint, RTF, Google Docs, DRM-free EPUB, DAISY", "Whatever is on screen"],
            ["Scanned pages (OCR)", "Yes, on device", "OCR camera scanner", "Yes, scanned PDFs and camera scanner", "No"],
            ["Free option", "Free download, 60 min read-aloud a week", "Free forever plan", "Subscription required, free trial", "Free"],
          ],
        },
        note: "Competitor details as stated on each maker's website or App Store page, December 2026. Check their pages for current plans and prices.",
      },
      {
        h: "Booklark",
        p: [
          "Booklark is a PDF and ebook reader that reads aloud, made for iPhone, iPad and Mac. Eight Kokoro neural voices ship inside the app and run on the device, so the first play works offline with no setup. English is bundled. Spanish, French, Japanese and Mandarin voices download on first use, and larger on-device voice models are available in Voice settings.",
          "Each word lights up as it is spoken, in page view or in reader mode. Speed runs from 1x to 3x, with sentence skip, 30-second skip, a sleep timer, Lock Screen controls, AirPlay and word-exact resume across launches. Reader mode offers 11 typefaces, including OpenDyslexic and Atkinson Hyperlegible, spacing and margin controls, 7 themes and a line focus ruler, all on the free plan.",
          "It is built for long documents. It skips references, footnotes and equations, runs on-device OCR on scanned PDFs, and scans paper into searchable PDFs with the camera. It can quiz you every few pages and turn missed questions into spaced-repetition cards that export to Anki. Articles come in by URL or the share sheet, and Up Next queues documents to play back to back.",
          "Pricing: free to download, with 60 minutes of read-aloud a week. One optional plan, Booklark Plus, is $9.99 a month for 1,200 minutes a week. Booklark runs only on Apple devices, so it is not a fit if you also need Windows, Android or a Chrome extension.",
        ],
      },
      {
        h: "Voice Dream Reader",
        p: [
          "A long-running iOS reader with deep accessibility support. Its App Store listing says all voices work offline, the spoken word is highlighted, scanned PDFs can be recognized, and it is optimized for VoiceOver, Braille and switch control. It reads PDF, Word, PowerPoint, RTF, Google Docs, DRM-free EPUB, DAISY and Bookshare books. A subscription is required, with a free trial for new users. See our Voice Dream Reader alternatives page for more.",
        ],
      },
      {
        h: "Speechify",
        p: [
          "Speechify covers iPhone, iPad, Android, Mac, Windows, the web and browser extensions. Its pricing page lists a free plan with standard voices and a Premium plan with many more AI voices and languages. It competes with NaturalReader on reach across devices. Our Speechify alternatives page compares it in detail.",
        ],
      },
      {
        h: "Apple Speak Screen",
        p: [
          "Free and already on your iPhone or iPad. Turn it on under Settings > Accessibility > Read & Speak and swipe down with two fingers from the top of the screen. In Safari, Listen to Page in the page menu reads articles. Neither keeps a library or remembers your place, but for occasional use they cost nothing.",
        ],
      },
      {
        h: "How to choose",
        list: [
          "You work across Windows, Chromebook, Android and iPhone, or your school provides a license: NaturalReader.",
          "You need DAISY, Bookshare or a Braille-focused workflow: Voice Dream Reader.",
          "You want the widest choice of AI voices on every platform: Speechify.",
          "You read PDFs, textbooks, ebooks and articles mainly on iPhone, iPad and Mac, and want offline neural voices, OCR and study tools with a free tier: try Booklark.",
          "You only need a page read now and then: Speak Screen.",
        ],
        p: ["Most of these are free to try. Load the same chapter into two of them and listen to a page in each before deciding."],
      },
    ],
    faq: [
      ["What is a good NaturalReader alternative for iPhone?", "Booklark is built for iPhone, iPad and Mac, with offline neural voices, word highlighting, OCR and quizzes, and it is free to download. Voice Dream Reader and Apple's Speak Screen are other iOS options."],
      ["Is there a free alternative to NaturalReader?", "Apple's Speak Screen and Safari's Listen to Page are free. Booklark is free to download, with 60 minutes of read-aloud a week."],
      ["Does Booklark work on Windows or Chromebook?", "No. Booklark runs on iPhone, iPad, Mac and Apple Watch. NaturalReader and Speechify cover Windows and browsers."],
      ["Does Booklark have a dyslexia font?", "Yes. OpenDyslexic and Atkinson Hyperlegible are among its 11 typefaces, on the free plan."],
      ["How much does Booklark cost?", "It is free to download. The one optional plan, Booklark Plus, is $9.99 a month."],
    ],
  },
  {
    slug: "text-to-speech-app-iphone",
    title: "Text to speech apps for iPhone: an honest comparison (2026)",
    h1: "Text to speech apps for iPhone",
    description: "Looking for a text to speech app for iPhone? An honest comparison starting with Apple's free Speak Screen, plus Booklark for whole books and PDFs offline with word highlighting.",
    kicker: "Compare",
    lede: "Your iPhone already has a text to speech reader built in, and for a page here and there it may be all you need. If you want whole books, scanned pages and listening with the screen off, you need an app. Here is the honest lay of the land, free options first.",
    ref: "om2-a-w210",
    sections: [
      {
        h: "Full disclosure, and the short answer",
        p: [
          "I made Booklark, so this page is written by a maker, not a neutral magazine. Where a built-in tool does the job, I will say so. Where Booklark is the wrong fit, I will say that too.",
          "Booklark reads any book, PDF or article out loud and highlights every word as it goes.",
          "The short answer: try the free Speak Screen first. If you mostly listen to long documents on Apple devices and want to follow along in the text, that is what Booklark is built for. It is free to download, with one optional plan, Booklark Plus, at $9.99 a month.",
        ],
      },
      {
        h: "The free one you already have: Speak Screen",
        p: [
          "Every iPhone and iPad includes Speak Screen and Speak Selection under Settings > Accessibility > Read & Speak. Turn on Speak Screen, open a document or book, and swipe down with two fingers from the top of the screen. The device reads what is on screen, and you can customize how the spoken text is highlighted. Speak Selection does the same for a selected passage. In Safari, Listen to Page in the page menu button reads an article aloud.",
          "This is genuinely good for its job: a form, a short handout, an article you want to hear once. It costs nothing and needs no download. Its limits show up on long reading. It reads only what is on screen, headers, page numbers and footnote markers included. It has no library, no queue and no memory of where you stopped in a 300-page book, and scanned pages that are really photographs have no text for it to read.",
        ],
        steps: [
          "Open Settings > Accessibility > Read & Speak and turn on Speak Screen.",
          "Open the page or document and swipe down with two fingers from the top edge.",
          "Use the controller that appears to pause or change speed.",
        ],
      },
      {
        h: "Side by side",
        table: {
          head: ["", "Booklark", "Speak Screen (built into iOS)"],
          rows: [
            ["Cost", "Free to download, 60 min of read-aloud a week. Booklark Plus $9.99 a month is the only plan", "Free"],
            ["Works offline", "Yes, 8 Kokoro neural voices are bundled in the app", "Yes, system voices"],
            ["Word-by-word highlight", "Yes, follows the voice in page view and reader mode", "Highlight style can be customized in Settings"],
            ["Whole books and PDFs", "Yes, with your library, queue and exact resume", "Reads what is on screen, page by page"],
            ["Scanned pages", "Yes, on-device text recognition and a camera scanner", "No"],
            ["Screen off", "Narration continues in the background, with Lock Screen controls", "Tied to what is on screen"],
            ["Platforms", "iPhone, iPad, Mac, Apple Watch", "Built into iPhone and iPad"],
          ],
        },
        note: "Apple's built-in features as described in Apple's iPhone User Guide. Booklark details from the app itself.",
      },
      {
        h: "Booklark",
        p: [
          "Booklark is a PDF and ebook reader for iPhone, iPad and Mac that reads aloud. Eight Kokoro neural voices ship inside the app and run on the device, so playback works offline from the first play, in airplane mode included. English is bundled. Spanish, French, Japanese and Mandarin voices download on first use, and the voice follows the page language. Larger on-device voice models are available in Voice settings.",
          "Each word lights up as it is spoken, in the original page view or in reader mode, which reflows a PDF into clean text blocks. Speed runs from 1x to 3x, with sentence skip, 30-second skip, a sleep timer at 15, 30 or 60 minutes or the end of the chapter, a scrubber with a time estimate, Lock Screen and Now Playing controls, and AirPlay. Narration resumes at the exact word where it stopped, even across launches, and hands off between iPhone, iPad and Mac.",
        ],
        list: [
          "Opens PDF, EPUB, DOCX, ODT, FB2, XHTML, DRM-free MOBI, AZW and AZW3, CBZ comics, Markdown and HTML, and web articles by URL or the share sheet.",
          "On-device text recognition for scanned and image-only PDFs, plus a camera scanner that turns paper pages into searchable PDFs.",
          "Skips references, footnotes and equations, and leaves out citation numbers like [19] by default, so papers and textbooks read like prose.",
          "A pronunciation dictionary for names and terms the voice gets wrong, set for one book or all of them.",
          "Reader mode with 11 typefaces, including Atkinson Hyperlegible and OpenDyslexic, adjustable size and spacing, 7 themes, and a line focus ruler.",
          "Up Next queue: play several books or articles back to back, or continue to the next unread item when one ends.",
          "Study tools if you want them: quizzes every few pages checked against the text, and missed questions become review cards you can export to Anki.",
          "Confidential mode keeps text and audio on the device and blocks cloud sources. Your library syncs through your own iCloud Drive.",
        ],
      },
      {
        h: "Where Booklark is the wrong fit",
        p: [
          "Honesty cuts both ways. Booklark runs only on iPhone, iPad, Mac and Apple Watch. If you also read on Windows or Android, or want a browser extension, look at the cross-platform readers instead; our Speechify alternatives and NaturalReader alternatives pages compare those. Booklark's voice roster is eight bundled Kokoro voices plus downloadable models, not hundreds of synthetic voices. If voice variety matters more than offline playback and book handling, another app is a better buy.",
        ],
      },
      {
        h: "How to choose",
        list: [
          "You need a page or two read now and then: Speak Screen. It is free and already on your phone.",
          "You listen to articles in Safari: Listen to Page handles one article at a time with nothing to install.",
          "You read whole books, PDFs, textbooks and scanned pages on Apple devices, offline, and want to follow the words: try Booklark. It is free to download.",
          "You need Windows, Android or a browser on the same service: choose a cross-platform reader.",
        ],
        steps: [
          "Download Booklark free from the App Store.",
          "Import a PDF, EPUB or article link from Files, AirDrop, Mail or the share sheet.",
          "Press Play, pick a voice and a speed between 1x and 3x, and listen with the words highlighted or the phone locked.",
        ],
      },
      {
        h: "Cost",
        p: [
          "Speak Screen and Listen to Page are part of iOS and free. Booklark is free to download, and the free plan includes 60 minutes of read-aloud a week. Booklark Plus, the one optional plan at $9.99 a month, raises read-aloud to 1,200 minutes a week. There are no other plans.",
        ],
      },
    ],
    faq: [
      ["What is the best free text to speech app for iPhone?", "The one already installed: Speak Screen under Settings > Accessibility > Read & Speak. It reads what is on screen with a customizable highlight. Booklark is also free to download and is built for whole books and PDFs."],
      ["Do I need an app to have my iPhone read text aloud?", "No. Speak Screen and Speak Selection are built into iOS, and Safari has Listen to Page for articles. An app earns its place with long documents, scanned pages, offline voices and remembering your place."],
      ["Can a text to speech app work offline on iPhone?", "Yes. Booklark bundles eight Kokoro neural voices that run on the device, so playback works without a connection from the first play."],
      ["Does Booklark highlight words as it reads?", "Yes. Each word lights up as it is spoken, in page view and in reader mode."],
      ["How much does Booklark cost?", "It is free to download, with 60 minutes of read-aloud a week. The one optional plan, Booklark Plus, is $9.99 a month."],
    ],
  },
  {
    slug: "read-aloud-app-word-highlight",
    title: "Read aloud apps with word highlighting for iPhone, iPad and Mac",
    h1: "Read aloud, with every word highlighted",
    description: "Follow-along word highlighting turns listening into reading: how it works, what to look for in a read aloud app, and how Booklark highlights each word as it is spoken.",
    kicker: "Guide",
    lede: "Listening to text is easy. Keeping your place is the hard part. A read aloud app with word highlighting puts a moving light on the exact word being spoken, so your eyes and ears stay together. Here is what that buys you, and what to look for before you download anything.",
    ref: "om2-a-w210",
    sections: [
      {
        h: "Why highlight the word at all",
        p: [
          "When ears and eyes get the same word at the same moment, listening stops being passive. Students can follow a textbook and actually notice the sentence they would have skimmed past. Language learners hear each word while seeing how it is spelled and where a sentence breaks. Anyone whose attention drifts while reading solo gets a moving target that quietly pulls them back to the line.",
          "None of that requires you to stare at the page the whole time. The highlight is there when you look, and gone from your mind when you walk, cook or ride the bus. That switch between following along and pure listening, in the same document, is the real feature.",
        ],
      },
      {
        h: "What to look for",
        list: [
          "Word-by-word highlighting, not just a block or paragraph tint, so your eyes have one place to land.",
          "A highlight that stays in sync with the voice at any speed, including fast speeds where reading alone would lose the line.",
          "Control over following: auto-scroll to the spoken paragraph, or the freedom to scroll yourself without losing the voice.",
          "A way back: when you look up from listening, a marker or banner shows the last spoken word so you can pick the thread up.",
          "The same highlight after a pause, a lock screen interlude, or opening the book days later.",
          "Your own material highlighted too: PDFs, ebooks, articles and scanned pages, not only text you typed into the app.",
        ],
      },
      {
        h: "The free built-in version",
        p: [
          "Apple's Speak Screen, under Settings > Accessibility > Read & Speak, includes a highlight for spoken text whose style you can customize, and Safari's Listen to Page reads articles aloud from the page menu. Both are free and worth trying first to see whether following along suits you. They are tied to what is on screen, keep no library, and do not remember your place in a long book.",
        ],
      },
      {
        h: "How Booklark does follow-along",
        p: [
          "Full disclosure: I made Booklark. Booklark reads any book, PDF or article out loud and highlights every word as it goes. The highlight runs in the original page view and in reader mode, where a PDF is reflowed into clean text blocks you can resize and restyle.",
        ],
        list: [
          "Follow voice toggle: while narrating, turn it off and the page stops auto-scrolling to the spoken paragraph, so you can look ahead or back freely while the voice continues.",
          "Resume banner on open names where you left off, and a yellow marker sits on the last spoken word. Tap it to dismiss it.",
          "Word-exact resume across launches: stop mid-sentence, come back days later, and the highlight and voice pick up at that word. Handoff carries the same word to your iPad or Mac.",
          "Lock Screen bookmark: the Now Playing bookmark command highlights the sentence being spoken as a key claim, and in the app a pen sweeps the highlight across the lines, so a good sentence heard hands-free is marked where you heard it.",
          "Speed from 1x to 3x with the highlight in sync, plus sentence skip, 30-second skip and a scrubber with a time estimate.",
          "Picture in Picture sentence video shows the current sentence as a video overlay. It is a Booklark Plus feature.",
        ],
      },
      {
        h: "Follow along, then look away",
        p: [
          "A good follow-along setup covers both ends of the day. At your desk, reader mode with the highlight on, a comfortable typeface and spacing, and the line focus ruler dimming everything outside the current lines. On the move, phone locked, narration continuing in the background with Lock Screen controls, 30-second skip and AirPlay, and the highlight waiting for you when you unlock.",
          "Eight Kokoro neural voices ship inside the app and run on the device, so follow-along highlighting works offline from the first play. Scanned PDFs go through on-device text recognition first, then highlight like any other page. References, footnotes and equations are skipped, and citation numbers like [19] are left out by default.",
        ],
      },
      {
        h: "A simple follow-along routine",
        steps: [
          "Import the book, chapter or article and open it in reader mode.",
          "Press Play and follow the highlighted word for a page or two to settle into the voice and speed.",
          "Raise the speed gradually. The highlight stays with the voice up to 3x.",
          "Mark what matters as you go: five tagged highlighters, notes on any selection, or the Lock Screen bookmark for sentences worth keeping.",
          "When you stop, stop anywhere. The resume banner and yellow marker bring you back to the last word next time.",
          "If the material is for a class, turn on a quiz every few pages. Missed questions become review cards, so listening leaves something behind.",
        ],
      },
      {
        h: "Cost",
        p: [
          "Booklark is free to download, and the free plan includes 60 minutes of read-aloud a week, highlight included. Booklark Plus, the one optional plan at $9.99 a month, raises read-aloud to 1,200 minutes a week. It is the only plan.",
        ],
      },
    ],
    faq: [
      ["What is a read aloud app with word highlighting?", "An app that speaks text while lighting up each word as it is spoken, so you can listen and follow along at the same time, or look away and return to the exact word later."],
      ["Does the iPhone have built-in word highlighting for speech?", "Speak Screen under Settings > Accessibility > Read & Speak lets you customize how spoken text is highlighted. It reads what is on screen and does not keep a library or remember your place in a book."],
      ["Can I scroll myself while Booklark reads?", "Yes. The Follow voice toggle, available while narrating, stops auto-scroll to the spoken paragraph so the page can be scrolled freely."],
      ["What happens to the highlight when I stop and come back?", "Booklark resumes at the exact word where narration stopped. A resume banner shows where you left off, and a yellow marker sits on the last spoken word until you dismiss it."],
      ["Does Booklark highlight scanned pages?", "Yes. Image-only and scanned pages go through on-device text recognition, then read aloud with word highlighting like any other page."],
      ["Is Booklark free?", "It is free to download, with 60 minutes of read-aloud a week. One optional plan, Booklark Plus, is $9.99 a month."],
    ],
  },
  {
    slug: "read-pdf-aloud-on-ipad",
    title: "Read a PDF aloud on iPad: page view, side by side, and offline voices",
    h1: "Read a PDF aloud on iPad",
    description: "Reading a PDF aloud on iPad: start with the free built-in Speak Screen, or use Booklark for page view reading, a second document side by side, markup, and offline narration that resumes at the exact word.",
    kicker: "Guide · iPad",
    lede: "An iPad is where a PDF stops feeling cramped: the page is big enough to follow, rotate, and keep beside another document. The question is which reader does the reading aloud. Start with the free built-in, then see whether you need a library, offline voices and a remembered place at the word.",
    ref: "om2-a-w212",
    sections: [
      {
        h: "Full disclosure, and the free route first",
        p: [
          "I made Booklark, so this page is written by a maker, not a neutral magazine. Where a built-in tool does the job, I will say so.",
          "Booklark reads any book, PDF or article out loud and highlights every word as it goes.",
          "On iPad, try Speak Screen first for a one-off page: Settings > Accessibility > Read & Speak, then swipe down with two fingers from the top of the screen. It is free, built in, and fine for a form or a short handout. Booklark earns its place on the longer work an iPad is actually used for: whole textbooks and papers, a second document open beside the first, markup as you listen, and narration that works offline and resumes at the exact word.",
        ],
      },
      {
        h: "Getting the PDF into the reader",
        p: [
          "Booklark imports PDF and EPUB through the file picker, by dropping a file on Home, with Cmd-O, or by opening the file in place. The empty-library guide points to Files, AirDrop, the share sheet, Calibre and catalogs for getting books in. Files shared to Booklark through the share sheet open the book import flow, and links and text clips go to Read later.",
        ],
        steps: [
          "Put the PDF where the file picker can reach it, then import it from the picker, a drop on Home, or Cmd-O.",
          "Open it and choose page view to keep the original layout, or reader mode to reflow the PDF into clean text blocks.",
          "Press Play in the listen deck, pick a voice and a speed, and follow the highlighted word or lock the iPad and keep listening.",
        ],
      },
      {
        h: "Why the big screen changes the read",
        list: [
          "Page view keeps the layout: pinch to zoom, position is restored, rotation keeps your page, night pages invert, and keep-awake holds the screen while you work.",
          "Reader mode reflows the PDF to text blocks with inline figure crops, and streamed pages keep a long paper moving. Reader settings cover 11 typefaces, size, bold, spacing, tracking, margins, width, alignment and 7 themes.",
          "A line focus ruler dims the page outside one to five lines and is draggable, so a dense page has one lit band to follow.",
          "Panels for Notes, Contents, Search and a Pages grid sit beside the page, with Cmd-F, Cmd-N, Cmd-M and Cmd-T shortcuts in the reader menu.",
          "Dynamic Type support and VoiceOver labels carry through the listen deck and its sheets.",
        ],
      },
      {
        h: "A second document, side by side",
        p: [
          "On iPad and Mac, Booklark opens a second document side by side, and the book menu offers open side by side. That suits the way a big screen gets used: the paper on one side, the textbook, notes or article it cites on the other, both in the same library instead of two apps fighting over the screen.",
          "Narration keeps playing after you close the reader, and the Home Listening card plays or pauses it and reopens at the spoken word. Handoff by page and word carries your place between iPhone, iPad and Mac, so a session started on the phone continues on the iPad at the same word.",
        ],
      },
      {
        h: "Marking the page while it reads",
        p: [
          "The pen tray carries five tag highlighters (Key, Method, Result, Question, Cite), a fineliner underline, a fountain pen and a pencil quote tool, with a drag-to-mark pen mode and per-line quads. Notes attach to a selection, and the notes panel exports as Markdown. From the Lock Screen, the Now Playing bookmark command highlights the sentence being spoken as a key claim, so a passage heard while the iPad is face-down is still marked where you heard it.",
          "Scanned and image-only PDFs go through on-device text recognition before they are read, and the built-in scanner turns paper pages into searchable PDFs. For papers, narration skips references, footnotes and equations and leaves out citation numbers like [19] by default.",
        ],
      },
      {
        h: "Offline on iPad, and what it costs",
        p: [
          "Eight Kokoro neural voices are bundled in the app and run on the device, so narration works offline from the first play. Speed runs from 1x to 3x, with sentence skip, 30-second skip, a scrubber, a sleep timer, Now Playing controls with background audio, and AirPlay. The Follow voice toggle stops auto-scroll while narrating, so you can scroll the page yourself while the voice continues. Word-exact resume picks narration up at the word where it stopped, even across launches.",
          "Booklark is free to download, with 60 minutes of read-aloud a week. Booklark Plus, the one optional plan at $9.99 a month, raises read-aloud to 1,200 minutes a week. There are no other plans. Your library syncs through your own iCloud Drive container, with nearby peer sync over MultipeerConnectivity as the local alternative.",
        ],
      },
      {
        h: "Where Booklark is the wrong fit on iPad",
        p: [
          "Booklark runs on iPhone, iPad, Mac and Apple Watch. If you also read on Windows or Android, or want a browser extension, this is the wrong shelf. The voice roster is the bundled Kokoro voices plus downloadable models, not a large cast of synthetic voices. And if all you need is an occasional page read today, the free Speak Screen already on your iPad does that without importing anything.",
        ],
      },
    ],
    faq: [
      ["What is the free way to read a PDF aloud on iPad?", "Speak Screen, under Settings > Accessibility > Read & Speak, reads what is on screen. Booklark is also free to download for whole PDFs, with a library, offline voices and exact-word resume."],
      ["Can Booklark open two PDFs side by side on iPad?", "Yes. Booklark supports a second document side by side on iPad and Mac, and the book menu offers open side by side."],
      ["Can I mark up a PDF while it reads aloud?", "Yes. The pen tray offers five tagged highlighters, underline and pen tools, drag-to-mark pen mode, and notes on a selection."],
      ["Does Booklark work offline on iPad?", "Yes. Eight Kokoro voices are bundled and run on the device, so narration works offline from the first play."],
      ["How much does Booklark cost?", "It is free to download, with 60 minutes of read-aloud a week. The one optional plan, Booklark Plus, is $9.99 a month."],
    ],
  },
  {
    slug: "audiobook-app-for-your-own-books",
    title: "An audiobook-style reader for books you already own",
    h1: "Listen to books you already own",
    description: "A reader for your own books: import PDF, EPUB and other files you already have, hear them read aloud offline on iPhone, iPad or Mac, and follow the words. How that differs from a subscription audiobook catalogue.",
    kicker: "Guide",
    lede: "A subscription audiobook library sells you listening inside its catalogue. A different problem has no catalogue at all: the book you need is already a file on your device, and nobody recorded it. That is the gap a read-aloud reader for your own files fills.",
    ref: "om2-a-w212",
    sections: [
      {
        h: "Full disclosure, and the short answer",
        p: [
          "I made Booklark, so this page is written by a maker, not a neutral magazine. If you want a performed recording of a title you do not own as a file, a subscription audiobook library is a reasonable place to look. This page covers the opposite case.",
          "Booklark reads any book, PDF or article out loud and highlights every word as it goes.",
          "Bring a PDF, EPUB or other file you already have, and Booklark voices it on the device, offline, with the text in front of you. It is free to download. The one optional plan, Booklark Plus, is $9.99 a month.",
        ],
      },
      {
        h: "Your files become the audiobook",
        p: [
          "Booklark opens PDF, EPUB, DOCX, ODT, FB2 and XHTML, DRM-free MOBI, AZW and AZW3 files, CBZ comics, Markdown and HTML. It also reads web articles by URL, pasted text, and paper pages scanned with the camera, and scanned or image-only PDFs go through on-device text recognition. EPUBs are typeset to PDF books at import, and EPUB and MOBI books open in reader mode, which reflows a PDF into clean text blocks.",
          "There is an honest limit: DRM files are rejected with a message. If your copy is locked by digital rights management, Booklark will not strip that lock, so check the file type before you rely on it.",
        ],
      },
      {
        h: "Your own library versus a subscription catalogue",
        table: {
          head: ["", "A subscription audiobook library", "Booklark with your own files"],
          rows: [
            ["Where the book comes from", "The service's catalogue, as a recorded production", "A file you already have: PDF, EPUB, article, scan or pasted text"],
            ["What you hear", "A recorded narration produced for that title", "On-device neural voices reading your text"],
            ["Text to follow", "Depends on the service and title", "The page itself, with each word highlighted as it is spoken"],
            ["Material with no recording", "Only if the catalogue carries it", "Papers, textbooks, scans and articles read as readily as books"],
            ["Your marks", "Depends on the service", "Highlighters, notes and bookmarks live in your library, and sync through your own iCloud Drive"],
          ],
        },
        note: "The middle column describes subscription audiobook libraries in general, not any one service. Booklark details are from the app itself.",
      },
      {
        h: "Listening offline, at your pace",
        list: [
          "Eight Kokoro neural voices ship inside the app and run on the device, so playback works offline from the first play. English is bundled; Spanish, French, Japanese and Mandarin voices download on first use, and the voice follows the page language.",
          "Read it tonight renders a whole book to cached speech in the current voice and speed, so a book prepared in advance plays from the cache. Cached speech size is shown per item, and you can delete it per item or all at once.",
          "Speed runs from 1x to 3x, with sentence skip, 30-second skip, Lock Screen chapter skip, a scrubber with a time estimate, and a sleep timer at 15, 30 or 60 minutes or the end of the chapter.",
          "Word-exact resume picks up at the word where you stopped, even across launches, and handoff carries the same word between iPhone, iPad and Mac.",
          "Up Next queues several books or articles to play back to back, and a finished document can continue with the next unread item on the same shelf.",
        ],
      },
      {
        h: "Listening that leaves something behind",
        p: [
          "Because the text is your own, listening can keep working after the chapter ends. Selections take notes and five kinds of tagged highlighter, missed quiz questions become review cards that export to Anki, and a pronunciation dictionary fixes names and terms for one book or all of them. Reader mode offers 11 typefaces, including Atkinson Hyperlegible and OpenDyslexic, adjustable size and spacing, 7 themes, and a line focus ruler.",
          "If you do not yet own the file, Booklark can add one: OPDS catalogs include Gutenberg, Standard Ebooks and Calibre content servers, and Explore searches sources including Gutenberg, Standard Ebooks, Open Library and the Internet Archive, with add-to-library from the results.",
        ],
      },
      {
        h: "Where this is the wrong fit",
        p: [
          "A synthetic on-device voice is not a performed recording, and Booklark's roster is eight bundled Kokoro voices plus downloadable models. If a cast performance of a bestseller is what you want, and you do not hold the text as a file, a subscription audiobook library fits better. Booklark also runs only on iPhone, iPad, Mac and Apple Watch, and it rejects DRM-locked files rather than unlocking them.",
        ],
      },
      {
        h: "Cost",
        p: [
          "Booklark is free to download, and the free plan includes 60 minutes of read-aloud a week. Booklark Plus, the one optional plan at $9.99 a month, raises read-aloud to 1,200 minutes a week. There are no other plans, and no catalogue subscription is involved either way.",
        ],
      },
    ],
    faq: [
      ["What is an audiobook app for your own books?", "A reader that voices files you already own, such as PDF, EPUB and articles, instead of streaming recordings from a catalogue. The narration is generated on your device, and the original text stays in front of you."],
      ["Can Booklark turn a PDF into an audiobook?", "It reads the PDF aloud with an on-device voice and word highlighting, and can render a whole book to cached speech in advance. It does not hand you a separate audio file to keep."],
      ["Does it work offline?", "Yes. Eight Kokoro voices are bundled in the app and run on the device, so narration works offline from the first play."],
      ["Will it open a DRM-locked ebook?", "No. DRM-free MOBI, AZW and AZW3 files open, and DRM files are rejected with a message."],
      ["How much does Booklark cost?", "It is free to download, with 60 minutes of read-aloud a week. The one optional plan, Booklark Plus, is $9.99 a month."],
    ],
  },
  {
    slug: "epub-to-speech-app",
    title: "EPUB to speech app for iPhone, iPad and Mac: how to choose",
    h1: "An EPUB to speech app, chosen honestly",
    description: "Turning a DRM-free EPUB into speech on iPhone, iPad or Mac: what to check in an EPUB to speech app, the free built-in route first, and where Booklark fits and where it does not.",
    kicker: "Compare",
    lede: "Search for an EPUB-to-speech app and you get a pile of near-identical promises. The useful question is narrower: will this app open your file, voice it without a connection, keep the words in front of you, and remember your place? Here is how to test that, starting with what is already free on your device.",
    ref: "om2-b-w213",
    sections: [
      {
        h: "Full disclosure, and the short answer",
        p: [
          "I made Booklark, so this page is written by a maker, not a neutral magazine. Where a free built-in tool does the job, I will say so.",
          "Booklark reads any book, PDF or article out loud and highlights every word as it goes.",
          "The short answer: if your EPUB is DRM-free and you read mainly on Apple devices, Booklark is built for exactly that job — import the file, press Play, and listen offline while following the text. It is free to download, with one optional plan, Booklark Plus, at $9.99 a month. If your copy is locked by its store, no separate app can open it, and the store's own reader is the honest place to start.",
        ],
      },
      {
        h: "First, the file has to be openable",
        p: [
          "An EPUB to speech app needs the book's text. A DRM-free EPUB — from Project Gutenberg, Standard Ebooks, a Calibre library, or an indie release you can open elsewhere — carries its text with it. A store-locked copy does not: it only opens in that store's app, whatever any reader promises.",
          "Booklark is plain about this. EPUBs are typeset into books at import and open in reader mode, and DRM files are rejected with a message instead of failing silently. DRM-free MOBI, AZW and AZW3 files typeset in the same way, with their images.",
        ],
      },
      {
        h: "The free route you already have",
        p: [
          "Before installing anything, try Apple's Speak Screen: Settings > Accessibility > Read & Speak, then open the book and swipe down with two fingers from the top of the screen. It reads what is on screen, for free, with a customizable highlight. For a chapter heard once, that may be enough.",
          "Where it runs short is whole-book listening. It is tied to what is visible on screen, it has no library to keep your books in, and finding your exact place again after you stop is up to you. That is the gap a dedicated EPUB reader fills — if the gap applies to you.",
        ],
      },
      {
        h: "What to check in an EPUB to speech app",
        list: [
          "Import you control: file picker, dropping the file on Home, Cmd-O, the share sheet, or AirDrop — not only books bought inside the app.",
          "Offline voices that run on the device, so a downloaded book plays on a plane, underground, or anywhere without signal.",
          "Word-by-word highlighting that follows the voice, so you can switch between listening and reading the same line.",
          "Speed control, sentence skip, a scrubber, and a sleep timer for listening in bed or on a commute.",
          "Exact resume: stop mid-sentence, return days later, and narration picks up at that word rather than at a chapter head.",
          "A way to get the book in the first place if you do not own the file: OPDS catalogs and other library sources inside the app.",
          "An honest answer about DRM, instead of a silent failure on a protected file.",
        ],
      },
      {
        h: "How Booklark meets that list",
        p: [
          "Booklark imports PDF and EPUB through the file picker, a drop on Home, Cmd-O, or open-in-place; files shared to it open the import flow. EPUBs are typeset to PDF books at import, and EPUB and MOBI books open in reader mode, which reflows the text into clean blocks you can restyle.",
        ],
        list: [
          "Eight Kokoro neural voices are bundled and run on the device, so playback works offline from the first play. English is bundled; Spanish, French, Japanese and Mandarin voices download on first use, and the voice follows the page language.",
          "Each word lights up as it is spoken, in page view or reader mode. Speed runs from 1x to 3x, with sentence skip, 30-second skip, a scrubber with a time estimate, and a sleep timer at 15, 30 or 60 minutes or the end of the chapter.",
          "Narration resumes at the exact word where it stopped, across launches, and handoff carries the same page and word between iPhone, iPad and Mac.",
          "Read it tonight renders a whole book to cached speech in the current voice and speed ahead of time; Up Next queues several books to play back to back.",
          "OPDS catalogs — Gutenberg, Standard Ebooks, a Calibre content server, or any OPDS 1 or 2 feed — can be browsed, searched and downloaded straight into your library when you need the file first.",
          "A pronunciation dictionary fixes character names and invented words, for one book or all of them, and reader settings cover 11 typefaces, spacing, 7 themes and a line focus ruler.",
        ],
      },
      {
        h: "Speak Screen or Booklark, side by side",
        table: {
          head: ["", "Booklark", "Speak Screen (built into iOS)"],
          rows: [
            ["Cost", "Free to download, 60 min of read-aloud a week. Booklark Plus $9.99 a month is the only plan", "Free"],
            ["EPUB handling", "Imports DRM-free EPUBs into your library; DRM files rejected with a message", "Reads whatever book app shows on screen"],
            ["Works offline", "Yes, 8 Kokoro neural voices are bundled in the app", "Yes, system voices"],
            ["Word-by-word highlight", "Yes, follows the voice in reader mode", "Highlight style can be customized in Settings"],
            ["Place memory", "Word-exact resume across launches and devices", "No library or book-length place memory"],
            ["Platforms", "iPhone, iPad, Mac, Apple Watch", "Built into iPhone and iPad"],
          ],
        },
        note: "Apple's built-in feature as described in Apple's iPhone User Guide. Booklark details from the app itself.",
      },
      {
        h: "Where Booklark is the wrong fit",
        p: [
          "Three honest limits. Booklark runs only on iPhone, iPad, Mac and Apple Watch, so it cannot replace an app you also use on Windows or Android. It will not open a DRM-locked purchase or strip its lock — if your EPUB lives inside a store's app, listen there. And the voice is a synthetic on-device voice, not a performed recording; if you want an actor's narration of a title you do not hold as a file, an audiobook catalogue fits better.",
        ],
      },
      {
        h: "Try it with one chapter first",
        steps: [
          "Download Booklark free from the App Store.",
          "Import one DRM-free EPUB from Files, AirDrop, the share sheet, or an OPDS catalog such as Gutenberg or a Calibre server.",
          "Open it in reader mode, press Play, pick a voice and a speed between 1x and 3x.",
          "Lock the phone and listen; later, reopen the book and check that narration resumes at the word where you stopped.",
        ],
      },
      {
        h: "Cost",
        p: [
          "Booklark is free to download, and the free plan includes 60 minutes of read-aloud a week. Booklark Plus, the one optional plan at $9.99 a month, raises read-aloud to 1,200 minutes a week. There are no other plans.",
        ],
      },
    ],
    faq: [
      ["What is an EPUB to speech app?", "An app that opens an EPUB file and voices its text, so you can hear your own ebook file instead of buying a separate audiobook. Booklark imports DRM-free EPUBs and reads them aloud on the device, offline, with each word highlighted as spoken."],
      ["Can any app convert a store-locked EPUB to speech?", "No separate app can open a DRM-locked copy; it only opens in its own store's app. Use that app's read-aloud there. DRM-free EPUBs, such as those from Gutenberg, Standard Ebooks or Calibre, open in Booklark."],
      ["Does Booklark work offline with EPUBs?", "Yes. Eight Kokoro voices are bundled and run on the device, and a whole book can be rendered to cached speech in advance."],
      ["What is the free way to hear an EPUB on iPhone?", "Speak Screen under Settings > Accessibility > Read & Speak reads what is on screen. Booklark is also free to download for whole-book listening with a library and exact resume."],
      ["How much does Booklark cost?", "It is free to download, with 60 minutes of read-aloud a week. The one optional plan, Booklark Plus, is $9.99 a month."],
    ],
  },
  {
    slug: "read-aloud-for-comprehension",
    title: "Read aloud for comprehension: listen, quiz, review",
    h1: "Read aloud for comprehension",
    description: "Listening is not the same as understanding. How Booklark pairs read-aloud with chapter and book quizzes, FSRS word cards, Anki export and exact-word resume so a listened chapter sticks.",
    kicker: "Study",
    lede: "Hearing a chapter to the end feels like learning it. Often it is only exposure. Comprehension comes from checking what stuck, fixing what did not, and meeting it again later — all while the book is still in front of you. Here is a read-aloud routine built on those three steps.",
    ref: "om2-b-w213",
    sections: [
      {
        h: "Full disclosure, and the short answer",
        p: [
          "I made Booklark, so this page is written by a maker, not a neutral magazine. Nothing here promises a score, a grade, or a guaranteed result — only the mechanics below, which you can test on one chapter.",
          "Booklark reads any book, PDF or article out loud and highlights every word as it goes.",
          "The short answer: listen with the words lit on the page, let the app quiz you on that text, turn every miss into a review card, and resume at the exact word next sitting. Booklark is free to download, with one optional plan, Booklark Plus, at $9.99 a month.",
        ],
      },
      {
        h: "Why listening alone is not comprehension",
        p: [
          "A voice sets a steady pace, and that pace can carry you past a paragraph you only half-followed. The words were heard; the meaning may not have landed. Comprehension shows itself when you can answer a question about the passage, explain a term in your own words, or find the line that supports a claim.",
          "So the useful question for a read-aloud app is not only how it sounds. It is whether anything happens after the sentence ends: a check, a card, a way back to the source. That is the part of this page worth testing.",
        ],
      },
      {
        h: "Step 1 — Listen while following the words",
        p: [
          "Booklark voices PDF, EPUB and article text with eight bundled Kokoro neural voices that run on the device, so listening works offline from the first play. Each word lights up as it is spoken, in page view or in reader mode, with speed from 1x to 3x. Following along keeps sound and print together; looking away is fine too, because the highlight is waiting when you look back.",
          "Narration resumes at the exact word where it stopped, even across launches, and a resume banner on open names where you left off, with a marker on the last spoken word. A study session can end mid-paragraph and restart at that word on your iPad or Mac, where handoff carries the same place.",
        ],
      },
      {
        h: "Step 2 — Check yourself against the text",
        list: [
          "Quiz every N pages: set a run of 1 to 5 questions while you listen. Questions are checked against the document's own text, so an answer has to come from the page, not from a general impression.",
          "Quiz this chapter, from the contents panel, or Quiz this book, from the reader menu: five questions drawn from up to six pages sampled across the range.",
          "Preview at the start of a chapter asks two warm-up questions before the reading proper, so you listen with something to listen for.",
          "Explain back lets you dictate an explanation in your own words and have it graded against a rubric.",
          "Every question and card carries a source chip that zooms into the highlighted page, so a miss takes you back to the exact lines that answer it.",
        ],
      },
      {
        h: "Step 3 — Keep the misses, spaced",
        p: [
          "A missed quiz question becomes an FSRS flash card automatically, and a selection or highlight can become a free-recall card as well — front from the text, back from your note. The review session then works the cards due: pick, check the evidence, grade yourself, and a miss shakes its head and brings the card back around.",
          "Cards can be suspended or deleted from the review menu, margin ticks mark pages that carry cards, and a daily review reminder can bring you back at a quiet hour you choose. When you are done in Booklark, Anki export sends all of the cards out, so the deck you built by listening is not trapped in the app.",
        ],
      },
      {
        h: "A comprehension routine, start to finish",
        steps: [
          "Import the chapter or book and open it in reader mode.",
          "Answer the two preview questions, if the chapter offers them, so you know what to listen for.",
          "Press Play and follow the highlighted word; mark key lines with the five tagged highlighters or a note as you go.",
          "Let the every-N-pages quiz interrupt you, and use its source chip whenever an answer surprises you.",
          "At the chapter end, run Quiz this chapter before moving on.",
          "Review the cards the misses created — in the session, or later from the daily reminder — and export to Anki when the deck is ready.",
          "Stop anywhere. Next sitting resumes at the exact word, on whichever Apple device you open.",
        ],
      },
      {
        h: "What this does not claim",
        p: [
          "Quizzes check answers against your document; they cannot tell you whether a whole course will go well, and spaced cards schedule reviews — they do not do the remembering for you. If a passage is badly scanned, run it through the on-device text recognition first; Booklark does that for image-only PDFs at import, and its camera scanner turns paper pages into searchable PDFs. And if you would rather listen with no checks at all, turn the quizzes off — the reader works without them.",
        ],
      },
      {
        h: "Cost",
        p: [
          "Booklark is free to download, and the free plan includes 60 minutes of read-aloud a week. Booklark Plus, the one optional plan at $9.99 a month, raises read-aloud to 1,200 minutes a week. There are no other plans.",
        ],
      },
    ],
    faq: [
      ["Does listening to a book improve comprehension by itself?", "Listening plus checking is the stronger claim this page makes. Booklark pairs read-aloud with quizzes checked against your text, source chips back to the page, and missed questions turned into review cards. Whether that raises any particular result is something to test on your own material."],
      ["How do the quizzes work in Booklark?", "You can be quizzed every N pages with 1 to 5 questions checked against the document text, or run Quiz this chapter or Quiz this book for five questions sampled across the range."],
      ["What happens when I miss a question?", "The missed question becomes an FSRS flash card. Review sessions bring cards back for you to pick, evidence-check and grade, and every card keeps a source chip to the highlighted page."],
      ["Can I use the cards in Anki?", "Yes. Booklark exports all of its cards to Anki. Cards can also be made directly from a selection or highlight."],
      ["What if I stop mid-chapter?", "Narration resumes at the exact word where it stopped, across launches and between iPhone, iPad and Mac, with a resume banner showing where you left off."],
      ["How much does Booklark cost?", "It is free to download, with 60 minutes of read-aloud a week. The one optional plan, Booklark Plus, is $9.99 a month."],
    ],
  },
  {
    slug: "pdf-listening-app-iphone",
    title: "PDF listening app for iPhone: how to choose",
    h1: "A PDF listening app for iPhone",
    description: "Choosing a PDF listening app for iPhone: import your own PDF, hear it offline, follow the highlighted word, and resume at the exact spot. The free built-in route first, then what to check.",
    kicker: "Compare",
    lede: "Search for a PDF listening app for iPhone and the results blur together. The useful test is narrower: can it open the PDF you already have, voice it without a connection, light each word as it is spoken, and put you back at the exact word you left? Here is how to check, starting with the free reader already on your phone.",
    ref: "om2-b-w214",
    sections: [
      {
        h: "Full disclosure, and the short answer",
        p: [
          "I made Booklark, so this page is written by a maker, not a neutral magazine. Where the free built-in tool does the job, I will say so.",
          "Booklark reads any book, PDF or article out loud and highlights every word as it goes.",
          "The short answer: for a page or two, Apple's Speak Screen is free and already installed. For whole PDFs you listen to over days — coursework, manuals, reports — pick an app by the checklist below. Booklark is built for that case: import your own PDF, hear it offline, follow the word highlight, and resume at the exact spot. It is free to download, with one optional plan, Booklark Plus, at $9.99 a month.",
        ],
      },
      {
        h: "The free route you already have",
        p: [
          "Every iPhone includes Speak Screen under Settings > Accessibility > Read & Speak. Turn it on, open the PDF, and swipe down with two fingers from the top of the screen. It reads what is on screen, and the highlight style for spoken text can be customized. For a form or a short handout, that is genuinely enough, and it costs nothing.",
          "Where it runs short is long PDFs. It reads only what is visible, page furniture and footnote markers included, it is tied to the screen being on, and it keeps no library or record of where you stopped in a 300-page document. A scanned PDF that is really a stack of page photos has no text for it to read at all.",
        ],
      },
      {
        h: "What to check in a PDF listening app for iPhone",
        list: [
          "Import you control: the file picker, the share sheet, AirDrop, or dropping the file in — your PDF goes into your library, not only files bought inside the app.",
          "Offline voices that run on the device, so the PDF plays on a plane, underground, or anywhere without signal, from the first play.",
          "Word-by-word highlighting that follows the voice, so you can switch between listening and reading the same line.",
          "Exact resume: stop mid-sentence, come back days later, and narration picks up at that word rather than at a page or chapter head.",
          "Screen-off playback with Lock Screen controls, so the phone can stay in your pocket while it reads.",
          "Scanned pages handled: on-device text recognition for image-only PDFs before they are voiced.",
          "Clean reading for documents: references, footnotes and equations skipped, citation numbers left out, so a paper reads like prose.",
          "Listening controls for long sessions: speed, sentence and 30-second skip, a scrubber, and a sleep timer.",
        ],
      },
      {
        h: "How Booklark meets that list",
        p: [
          "Booklark imports PDF through the file picker, by dropping a file on Home, with Cmd-O, or by opening the file in place; files shared to it from Mail, Safari or other apps open the book import flow, and AirDrop works too. Page view keeps the original layout — pinch to zoom, position restored, rotation keeps your page — while reader mode reflows the PDF into clean text blocks. Opening a book first runs a preparing step that renders pages ahead of the voice and shows its progress.",
        ],
        list: [
          "Eight Kokoro neural voices are bundled in the app and run on the device, so playback works offline from the first play. English is bundled; Spanish, French, Japanese and Mandarin voices download on first use, and the voice follows the page language.",
          "Each word lights up as it is spoken, in page view or reader mode. Speed runs from 1x to 3x, with sentence skip, 30-second skip, a scrubber with a time estimate, and a sleep timer at 15, 30 or 60 minutes or the end of the chapter.",
          "Narration continues in the background with the phone locked, with Now Playing and Lock Screen controls, remote commands, and AirPlay.",
          "Word-exact resume picks up at the word where narration stopped, even across launches. A resume banner on open names where you left off, with a marker on the last spoken word, and handoff carries the same word between iPhone, iPad and Mac.",
          "Image-only and scanned PDFs go through on-device text recognition, and OCR repair cleans the text before it is spoken. The camera scanner turns paper pages into searchable PDFs.",
          "References, footnotes and equations are skipped, and citation numbers like [19] are left out by default. A pronunciation dictionary fixes names and terms the voice gets wrong, for one book or all of them.",
        ],
      },
      {
        h: "Speak Screen or Booklark, side by side",
        table: {
          head: ["", "Booklark", "Speak Screen (built into iOS)"],
          rows: [
            ["Cost", "Free to download, 60 min of read-aloud a week. Booklark Plus $9.99 a month is the only plan", "Free"],
            ["Your PDFs", "Imports your own PDFs into a library, with a queue and exact resume", "Reads whatever PDF app shows on screen"],
            ["Works offline", "Yes, 8 Kokoro neural voices are bundled in the app", "Yes, system voices"],
            ["Word-by-word highlight", "Yes, follows the voice in page view and reader mode", "Highlight style can be customized in Settings"],
            ["Scanned pages", "Yes, on-device text recognition and a camera scanner", "No"],
            ["Screen off", "Narration continues in the background, with Lock Screen controls", "Tied to what is on screen"],
            ["Platforms", "iPhone, iPad, Mac, Apple Watch", "Built into iPhone and iPad"],
          ],
        },
        note: "Apple's built-in feature as described in Apple's iPhone User Guide. Booklark details from the app itself.",
      },
      {
        h: "Where Booklark is the wrong fit",
        p: [
          "Honesty cuts both ways. If you only need the occasional page read today, Speak Screen already on your iPhone does that without importing anything. Booklark runs only on iPhone, iPad, Mac and Apple Watch, so it cannot replace an app you also use on Windows or Android. And the voice is a synthetic on-device voice from a bundled set of eight, not a performed recording or a large cast of synthetic voices; if voice variety matters most, test another app on the same PDF.",
        ],
      },
      {
        h: "Try it with one PDF first",
        steps: [
          "Download Booklark free from the App Store.",
          "Import one PDF from Files, AirDrop, Mail or the share sheet, and let the preparing step finish.",
          "Press Play, pick a voice and a speed between 1x and 3x, and follow the highlighted word for a page or two.",
          "Lock the phone and listen; then reopen the PDF and check that narration resumes at the word where you stopped.",
        ],
      },
      {
        h: "Cost",
        p: [
          "Booklark is free to download, and the free plan includes 60 minutes of read-aloud a week. Booklark Plus, the one optional plan at $9.99 a month, raises read-aloud to 1,200 minutes a week. There are no other plans.",
        ],
      },
    ],
    faq: [
      ["What is the best free PDF listening app for iPhone?", "Try the built-in Speak Screen first: Settings > Accessibility > Read & Speak, then swipe down with two fingers from the top of the screen. Booklark is also free to download for whole PDFs, with a library, offline voices and exact-word resume."],
      ["Can I listen to my own PDFs offline on iPhone?", "Yes. Booklark bundles eight Kokoro voices that run on the device, so imported PDFs play without a connection from the first play."],
      ["Does Booklark highlight words as it reads a PDF?", "Yes. Each word lights up as it is spoken, in the original page view or in reader mode."],
      ["What happens if I stop a PDF halfway through?", "Narration resumes at the exact word where it stopped, even across launches, and a banner shows where you left off."],
      ["Can it read a scanned PDF?", "Yes. Image-only pages go through on-device text recognition at import, then read aloud with word highlighting like any other page."],
      ["How much does Booklark cost?", "It is free to download, with 60 minutes of read-aloud a week. The one optional plan, Booklark Plus, is $9.99 a month."],
    ],
  },
  {
    slug: "read-aloud-for-beginner-readers",
    title: "Read aloud for beginner readers: follow-along highlighting",
    h1: "Read aloud for beginner readers",
    description: "A read-aloud reader for new readers, described by its features: follow-along word highlighting, larger text with Atkinson Hyperlegible and OpenDyslexic options, a focus ruler, and Lock Screen controls.",
    kicker: "Guide",
    lede: "For a new reader, a read-aloud app can put the voice and the print on the same word at the same moment. This page describes the features that make that possible — follow-along highlighting, type you can enlarge and restyle, and controls that work from the Lock Screen — and nothing more. It makes no claim about learning outcomes.",
    ref: "om2-b-w214",
    sections: [
      {
        h: "Full disclosure, and what this page is",
        p: [
          "I made Booklark, so this page is written by a maker, not a neutral magazine. It describes features you can check yourself on any book. It does not claim that listening changes reading ability, grades, or any other outcome — no app, including this one, should be taken on that promise here.",
          "Booklark reads any book, PDF or article out loud and highlights every word as it goes.",
          "Booklark is free to download, with one optional plan, Booklark Plus, at $9.99 a month. The reading and display settings below work on the free plan; narration is part of the 60 read-aloud minutes a week on that plan.",
        ],
      },
      {
        h: "What a follow-along setup includes",
        list: [
          "A voice that reads the book aloud while the current word is lit on the page, so sound and print arrive together.",
          "Speed you set yourself, from the normal reading speed upward, plus a way to jump by sentence.",
          "Text you can make larger and restyle: size, spacing, typeface and background, set with a live preview.",
          "A way to cut the rest of the page down to a few lines, so there is less to look at.",
          "Controls that work with the screen locked, so the book can keep playing while hands are busy.",
          "A remembered place: stop anywhere, and the same word is waiting next time.",
        ],
      },
      {
        h: "Follow along in Booklark",
        p: [
          "Booklark voices your own books, PDFs and articles with eight Kokoro voices that run on the device, offline from the first play. Each word lights up as it is spoken, in the original page view or in reader mode, which reflows a PDF or ebook into clean text blocks. Speed runs from 1x to 3x, with sentence skip, a 30-second skip, and a scrubber that shows where you are in the book.",
          "The Follow voice toggle stops the page auto-scrolling to the spoken paragraph while narration continues, so the page can be scrolled by hand — ahead to a picture, back to a sentence — without losing the voice.",
        ],
      },
      {
        h: "Make the text larger and easier to look at",
        p: [
          "Reader settings cover 11 bundled typefaces — including Atkinson Hyperlegible and OpenDyslexic — plus text size, bold, letter spacing, line spacing, margins, line width and alignment, and 7 color themes, with the preview pinned on screen while you adjust. In practical terms: the letters can be made big, the lines can be spaced out, and the background can be switched to whatever is comfortable, then left that way for the next book.",
          "A line focus ruler dims the page outside a band of one to five lines and can be dragged to where the reading is. There is less page competing for attention, and the band VoiceOver can adjust too. On the typefaces themselves, the honest note from our dyslexia guide applies here as well: they are options to try, and this page claims no effect from any font.",
        ],
      },
      {
        h: "Controls that do not need the page",
        list: [
          "Lock Screen and Now Playing controls keep narration going with the device locked, including background audio and AirPlay. Lock Screen speed control runs from 1x to 3x, with next and previous track skip by chapter.",
          "A sleep timer at 15, 30 or 60 minutes or the end of the chapter stops a bedtime listen without anyone reaching for the phone.",
          "Word-exact resume: narration picks up at the word where it stopped, even across launches. A resume banner on open names the place, and a marker sits on the last spoken word until it is dismissed.",
          "The listen deck and its sheets carry Dynamic Type support and VoiceOver labels, so the controls themselves can be scaled and spoken.",
          "Sentence skip and the scrubber move to a chosen sentence or moment without restarting the book.",
        ],
      },
      {
        h: "Words that need a second look",
        p: [
          "Selecting a word offers Define, which shows its meaning without leaving the book. If the voice keeps saying a name or word differently than your household does, the pronunciation dictionary stores how it should be said — for one book, or for all of them — and applies it before the voice speaks. Picture in Picture sentence video, a Booklark Plus feature, can show the current sentence as an overlay while you listen.",
        ],
      },
      {
        h: "Getting books onto the page",
        steps: [
          "Import a PDF, EPUB or article from Files, AirDrop or the share sheet; on Mac, drop it on Home or press Cmd-O.",
          "For a paper book, scan the pages with the camera. Booklark straightens them, runs on-device text recognition, and saves a searchable PDF you can press Play on.",
          "Open it in reader mode, enlarge the text and pick a typeface with the pinned preview.",
          "Press Play, follow the highlighted word, and stop anywhere — the place is kept at the word.",
        ],
      },
      {
        h: "What this page does not claim",
        p: [
          "This page describes features only. It makes no claim that following along teaches reading, raises a level, or produces any particular result, and nothing here is a substitute for a teacher, a reading program, or professional assessment. What an app can honestly offer is the setup above — a voice, a lit word, larger type, and a kept place — in your own books. Whether and how you use it is your call, and the free built-in Speak Screen under Settings > Accessibility > Read & Speak is a reasonable place to try follow-along listening before installing anything.",
        ],
      },
      {
        h: "Cost",
        p: [
          "Booklark is free to download, and the free plan includes 60 minutes of read-aloud a week. Booklark Plus, the one optional plan at $9.99 a month, raises read-aloud to 1,200 minutes a week. There are no other plans.",
        ],
      },
    ],
    faq: [
      ["Does Booklark teach beginner readers to read?", "No claim of that kind is made here. Booklark is a read-aloud reader: it voices your books on the device and lights each word as it is spoken, with resizable text and Lock Screen controls. This page describes those features only."],
      ["Can the text be made bigger?", "Yes. Reader settings adjust size, bold, spacing, margins and width across 11 typefaces, with a live preview pinned while you change them."],
      ["Which typefaces are included?", "Atkinson Hyperlegible and OpenDyslexic are bundled among 11 typefaces, alongside 7 color themes. They are options to try; no effect is claimed for any font."],
      ["Can a beginner reader control playback from the Lock Screen?", "Yes. Narration continues with the screen locked, with Now Playing controls, speed from 1x to 3x, chapter skip, and a sleep timer."],
      ["What if we stop in the middle of a page?", "Narration resumes at the exact word where it stopped, and a banner on open shows where you left off."],
      ["How much does Booklark cost?", "It is free to download, with 60 minutes of read-aloud a week. The one optional plan, Booklark Plus, is $9.99 a month."],
    ],
  },
  {
    slug: "text-to-speech-for-college-students",
    title: "Text to speech for college students: course packs, textbooks and quizzes",
    h1: "Text to speech for college students",
    description: "Text to speech for college reading: import course-pack and textbook PDFs, OCR scanned pages on device, listen offline with word highlighting, quiz by chapter or book, and export FSRS cards to Anki.",
    kicker: "Study",
    lede: "College reading arrives as PDFs, scanned course packs and printed textbooks, often with no audio edition. This page shows a semester workflow in one reader app: bring the file or scan the pages, listen with the words lit as they are spoken, quiz yourself by chapter or by book, and send missed questions to review cards you can export to Anki.",
    ref: "om2-b-w215",
    sections: [
      {
        h: "Full disclosure, and the short answer",
        p: [
          "I made Booklark, so this page is written by a maker, not a neutral magazine. It describes features you can check in the app itself, and it makes no promise about grades or exam results.",
          "Booklark reads any book, PDF or article out loud and highlights every word as it goes.",
          "Booklark is free to download, with one optional plan, Booklark Plus, at $9.99 a month. The features below are the college workflow: OCR for scanned pages, chapter and book quizzes, FSRS review cards, Anki export, and offline listening.",
        ],
      },
      {
        h: "Bring the reading you were assigned",
        p: [
          "Booklark imports PDF and EPUB through the file picker, by dropping a file on Home, with Cmd-O, or by opening a file in place. Files shared from Mail, Safari or another app open the same import flow, and AirDrop works too. DOCX, ODT, FB2, XHTML, Markdown and HTML open as typeset documents, and DRM-free MOBI, AZW and AZW3 files open as books; DRM files are rejected with a message.",
        ],
        steps: [
          "Import the chapter PDF, course pack or ebook file you already have.",
          "Or scan paper pages with the camera scanner, which rectifies the pages and saves a searchable PDF.",
          "Open the document and press Play. Pick a voice and a speed from 1x to 3x.",
          "Lock the phone, or follow the highlighted word on screen — narration continues either way.",
        ],
      },
      {
        h: "Scanned course packs get text first",
        p: [
          "A scanned course pack is usually page images, not text. Booklark runs OCR on image-only PDFs on the device, so scanned pages become selectable, searchable text that can then be read aloud. Live Text selection works on scanned pages too, and OCR repair cleans the text before it is spoken.",
          "References, footnotes and equations are skipped during narration, and citation numbers like [19] can be left out, so a dense chapter is voiced as prose rather than page furniture.",
        ],
        list: [
          "Camera scanner (VisionKit) rectifies pages and OCRs them to a searchable PDF in your library.",
          "Image-only PDFs are recognised on the device at import, before the voice reaches them.",
          "Selections on scanned pages support the same reading tools as born-digital PDFs: highlights, notes, Define and Explain.",
        ],
      },
      {
        h: "Listen offline, follow or pocket the phone",
        list: [
          "Eight Kokoro voices are bundled in the app and run on the device, so playback works offline from the first play — in a lecture hall, on a bus, or in airplane mode.",
          "Each word lights up as it is spoken, in page view or in reader mode, which reflows the PDF into clean text blocks.",
          "Speed runs from 1x to 3x, with sentence skip, a 30-second skip, and a scrubber with a time estimate.",
          "With the screen locked, narration continues in the background with Now Playing and Lock Screen controls, remote commands and AirPlay. Lock Screen speed control runs from 1x to 3x, with next and previous track skip by chapter.",
          "A sleep timer at 15, 30 or 60 minutes, or the end of the chapter, stops a late listen at a natural break.",
          "Word-exact resume: stop anywhere and narration picks up at that word, even across launches, with a banner on open naming where you left off.",
          "On iPad and Mac, a second document can open side by side — the textbook next to the lecture slides, for example.",
        ],
      },
      {
        h: "Quiz the chapter, then quiz the book",
        p: [
          "Listening is the input. Booklark also checks the input against the text itself. Quiz every N pages runs 1 to 5 questions paced through the document, with answers checked against the PDF text. Quiz this chapter sits in the contents panel, and Quiz this book in the reader menu asks 5 questions sampled from up to 6 pages across the whole range.",
          "That distinction matters in a course: a chapter quiz follows tonight's reading, while a book quiz samples the full assigned range before an exam. Both run from the same document you already imported, scanned pages included, because the recognised text is the text being quizzed.",
        ],
      },
      {
        h: "Missed questions become review cards",
        p: [
          "A missed quiz question becomes an FSRS flash card. A review session picks cards back up for grading, each card carries a source chip that opens the highlighted page it came from, and a daily review reminder can prompt the session (it stops after three ignored reminders).",
          "You can also make a card directly from a selection or a highlight: the front comes from the text, the back from your note. When the deck is ready to leave the app, Anki export sends all cards out. Highlights and notes export as Markdown as well, and a pronunciation dictionary stores how technical terms and names should be said, for one book or all of them.",
        ],
        steps: [
          "Listen to the chapter, following the highlight or with the phone locked.",
          "Run Quiz this chapter, or let the every-N-pages quiz interrupt as you go.",
          "Miss a question and it joins the FSRS deck automatically.",
          "Review the deck in a short session; open the source page from the card's chip when you need the context.",
          "Export all cards to Anki when you want them in your usual study deck.",
        ],
      },
      {
        h: "A semester routine",
        steps: [
          "At the start of a unit: import the PDFs, or scan the printed course pack into searchable PDFs.",
          "On the move: listen offline at your chosen speed, locking the phone, with the chapter skip on the Lock Screen when you change sections.",
          "At your desk: reopen at the exact word, read your highlights and notes, and run the chapter quiz beside the slides on iPad or Mac.",
          "Daily: clear the review session of missed-question cards.",
          "Before the exam: run Quiz this book across the whole document, then export the cards to Anki if that is where you revise.",
        ],
      },
      {
        h: "Where Booklark is the wrong fit",
        p: [
          "Booklark runs on iPhone, iPad, Mac and Apple Watch only, so it does not replace a reader you also use on Windows or Android. It opens DRM-free files; a textbook locked to a rental platform stays in that platform's app. The voice is one of the bundled on-device Kokoro voices plus downloadable models, not a performed audiobook recording. And narration on the free plan is metered in weekly minutes, described under Cost below.",
        ],
      },
      {
        h: "Cost",
        p: [
          "Booklark is free to download, and the free plan includes 60 minutes of read-aloud a week. Booklark Plus, the one optional plan at $9.99 a month, raises read-aloud to 1,200 minutes a week. There are no other plans.",
        ],
      },
    ],
    faq: [
      ["Can Booklark read a scanned course pack?", "Yes. Image-only PDFs go through on-device OCR at import, and paper pages can be scanned with the camera into searchable PDFs. The recognised text is then read aloud with word highlighting."],
      ["How do the chapter and book quizzes work?", "Quiz every N pages asks 1 to 5 questions checked against the document text. Quiz this chapter runs from the contents panel, and Quiz this book asks 5 questions sampled from up to 6 pages across the whole book."],
      ["What happens to a question I miss?", "It becomes an FSRS flash card. Review sessions bring cards back for grading, each card's source chip opens the highlighted page, and all cards can be exported to Anki."],
      ["Can I make my own cards from the reading?", "Yes. Making a card from a selection or highlight uses the text as the front and your note as the back."],
      ["Does it work offline?", "Yes. Eight Kokoro voices are bundled and run on the device, and OCR on scanned pages runs on the device too."],
      ["How much does Booklark cost?", "It is free to download, with 60 minutes of read-aloud a week. The one optional plan, Booklark Plus, is $9.99 a month."],
    ],
  },
  {
    slug: "read-aloud-app-for-seniors",
    title: "Read aloud app for seniors: large type and Lock Screen controls",
    h1: "A read aloud app, set up the way you like it",
    description: "A read aloud reader described by its features: adjustable text size and 11 typefaces, Dynamic Type and VoiceOver labels on the listening controls, Lock Screen chapter and speed controls, sleep timer, and exact-word resume. Bring your own books and files.",
    kicker: "Guide",
    lede: "This page describes a read aloud app by its features — type you can make larger and restyle, controls that work from the Lock Screen, a voice that runs on the device, and a remembered place at the exact word. It makes no claim about health, vision, memory, or any other outcome. The settings below are there to be adjusted until the page and the controls suit the person holding the device.",
    ref: "om2-b-w215",
    sections: [
      {
        h: "Full disclosure, and what this page is",
        p: [
          "I made Booklark, so this page is written by a maker, not a neutral magazine. It describes features you can check yourself in the app, on your own books. It makes no claim that any feature improves eyesight, hearing, memory or health, and nothing here replaces care or advice from a professional.",
          "Booklark reads any book, PDF or article out loud and highlights every word as it goes.",
          "Booklark is free to download, with one optional plan, Booklark Plus, at $9.99 a month. The type settings, importing and scanning below work on the free plan; narration is part of the 60 read-aloud minutes a week on that plan.",
        ],
      },
      {
        h: "Make the type larger, and leave it that way",
        p: [
          "Reader settings cover 11 bundled typefaces — including Atkinson Hyperlegible and OpenDyslexic — with text size, bold, letter spacing, line spacing, tracking, margins, line width and alignment, and 7 color themes. The preview stays pinned on screen while you adjust, so changes are visible as you make them, and the settings carry to the next book.",
        ],
        list: [
          "Text size you set yourself, with a live preview pinned while you change it.",
          "Bold, letter spacing, line spacing, margins and line width as separate controls, not one preset.",
          "7 color themes for light and dark reading conditions.",
          "11 typefaces to choose from, including Atkinson Hyperlegible and OpenDyslexic. They are options to try; no effect is claimed for any font.",
          "A line focus ruler that dims the page outside a band of one to five lines, dragged to where the reading is. VoiceOver can adjust it.",
          "In reader mode a PDF is reflowed into clean text blocks, which can then be resized and restyled.",
        ],
      },
      {
        h: "Controls for listening, including on the Lock Screen",
        list: [
          "Lock Screen speed control runs from 1x to 3x, with next and previous track skip by chapter — change speed or chapter without unlocking the phone.",
          "Now Playing and remote commands cover the basics from the Lock Screen and connected devices: play and pause, a 30-second skip, and a scrub bar.",
          "Speed in the app also runs from 1x to 3x, with sentence skip and a scrubber that shows where you are in the book.",
          "A sleep timer at 15, 30 or 60 minutes, or the end of the chapter, stops a bedtime listen without reaching for the phone.",
          "Background audio keeps narration playing with the screen locked; AirPlay can route it to another speaker.",
          "The listen deck and its sheets carry Dynamic Type support and VoiceOver labels, so the controls themselves can be scaled up and spoken by VoiceOver.",
        ],
      },
      {
        h: "Picking up at the exact word",
        p: [
          "Narration resumes at the exact word where it stopped, even across launches. A resume banner on open names where you left off, and a marker sits on the last spoken word until it is dismissed. Handoff carries the same page and word between iPhone, iPad and Mac, so a book started in one place can be continued in another at the same spot.",
          "Each word lights up as it is spoken, in the original page view or in reader mode. The Follow voice toggle turns off auto-scroll to the spoken paragraph, so the page can be scrolled by hand while the voice keeps going.",
        ],
      },
      {
        h: "The voice runs on the device",
        p: [
          "Eight Kokoro voices are bundled in the app and run on the device, so the first play works without a connection — no Wi-Fi needed at home, on a trip, or anywhere else. English is bundled; Spanish, French, Japanese and Mandarin voices download on first use. Tone, pitch and pause settings are in Voice settings, and a pronunciation dictionary stores how a name or word should be said, for one book or all of them.",
        ],
      },
      {
        h: "Bring your own books and files",
        steps: [
          "Import a PDF or EPUB from the file picker, by dropping it on Home, with Cmd-O on Mac, or by opening it in place.",
          "Files shared from Mail, Safari or another app open the import flow; AirDrop works too. The share extension sends links and text to Read later, and shared files open the book import.",
          "Paste text, Markdown or HTML into a sheet and it is typeset into a document you can listen to.",
          "For a paper book, scan the pages with the camera. The scanner rectifies them, runs on-device text recognition, and saves a searchable PDF you can press Play on.",
          "DOCX, ODT, FB2, XHTML, DRM-free MOBI and AZW files open as documents or books; DRM files are rejected with a message.",
          "Open the book, set the type size and spacing with the pinned preview, press Play, and lock the device if you like.",
        ],
      },
      {
        h: "What this page does not claim",
        p: [
          "This page describes features only. It makes no claim about eyesight, hearing, memory, comfort or any health outcome, and no font, theme or setting is presented as doing more than changing how the page looks and sounds. Apple's built-in Speak Screen, under Settings > Accessibility > Read & Speak, is a free way to try read-aloud listening before installing anything; Booklark is for when you want your own books in a library, offline voices, and a remembered place in a long book.",
        ],
      },
      {
        h: "Cost",
        p: [
          "Booklark is free to download, and the free plan includes 60 minutes of read-aloud a week. Booklark Plus, the one optional plan at $9.99 a month, raises read-aloud to 1,200 minutes a week. There are no other plans.",
        ],
      },
    ],
    faq: [
      ["Can the text be made larger?", "Yes. Reader settings adjust size, bold, spacing, margins and width across 11 typefaces, with a live preview pinned while you change them. The listen deck also supports Dynamic Type."],
      ["What Lock Screen controls are there?", "Speed from 1x to 3x and next or previous track skip by chapter on the Lock Screen, plus Now Playing controls with a 30-second skip and scrub bar, a sleep timer, and background audio with the screen locked."],
      ["Does it work with VoiceOver?", "The listen deck and its sheets carry VoiceOver labels, and VoiceOver can adjust the line focus ruler."],
      ["What if I stop in the middle of a page?", "Narration resumes at the exact word where it stopped, even across launches, and a banner on open shows where you left off."],
      ["Can I bring my own books?", "Yes. Import PDF, EPUB and other files from Files, AirDrop, the share sheet or by dropping them on Home, paste text to typeset, or scan paper pages with the camera into a searchable PDF."],
      ["How much does Booklark cost?", "It is free to download, with 60 minutes of read-aloud a week. The one optional plan, Booklark Plus, is $9.99 a month."],
    ],
  },
  {
    slug: "read-aloud-for-commuters",
    title: "Read aloud for commuters: Lock Screen controls, offline listening, exact-word resume",
    h1: "Read aloud for commuters",
    description: "Listening to your own books and PDFs on the way to work: Lock Screen speed and chapter controls, offline on-device voices, word-exact resume, and importing your own files. Features only.",
    kicker: "Guide",
    lede: "A commute is listening time with your hands busy and your phone in your pocket. This page describes the controls that setup needs — changing speed and chapter from the Lock Screen, playing offline, and resuming at the exact word — applied to books and files you import yourself. It describes features only and makes no claim about outcomes.",
    ref: "om2-b-w216",
    sections: [
      {
        h: "Full disclosure, and what this page is",
        p: [
          "I made Booklark, so this page is written by a maker, not a neutral magazine. It describes features you can check yourself in the app, on your own books. It makes no claim that listening on a commute improves memory, learning or habits.",
          "Booklark reads any book, PDF or article out loud and highlights every word as it goes.",
          "Booklark is free to download, with one optional plan, Booklark Plus, at $9.99 a month. Importing and reading cost nothing; narration uses the free plan allowance of 60 read-aloud minutes a week.",
        ],
      },
      {
        h: "Phone locked, controls on the Lock Screen",
        list: [
          "Lock Screen speed control runs from 1x to 3x, so speed can be changed without unlocking the phone.",
          "Next and previous track skip by chapter on the Lock Screen — move between chapters hands-free on the train or bus.",
          "Now Playing and remote commands cover play and pause, a 30-second skip and a scrub bar from the Lock Screen and connected devices.",
          "Background audio keeps narration playing after the reader closes and with the phone locked.",
          "AirPlay can route the audio to another speaker.",
          "In the app, speed also runs from 1x to 3x, with sentence skip and a scrubber that shows an estimate of time remaining.",
        ],
      },
      {
        h: "Offline listening",
        p: [
          "Eight Kokoro neural voices are bundled in the app and run on the device, so the first play works without a connection — no Wi-Fi or mobile data is used for the voice. English is bundled; Spanish, French, Japanese and Mandarin voices download on first use, and the voice follows the page language.",
          "Read it tonight renders a whole book to cached speech in the current voice and speed before a trip, in the background while charging. Cached speech size is shown per item, and it can be deleted per item or all at once.",
        ],
      },
      {
        h: "Picking up at the exact word",
        p: [
          "Narration resumes at the exact word where it stopped, even across launches. A resume banner on open names where you left off, and a marker sits on the last spoken word until it is dismissed.",
          "Narration also keeps playing after the reader is closed; the Home Listening card plays or pauses it and reopens the book at the spoken word. Handoff carries the same page and word between iPhone, iPad and Mac.",
        ],
      },
      {
        h: "Bring your own imports",
        steps: [
          "Download Booklark from the App Store. It is free to download.",
          "Import a PDF or EPUB from the file picker, AirDrop, the share sheet, or by dropping it on Home. On Mac, Cmd-O also works.",
          "The share extension sends links and text to Read later, and shared files open the book import flow.",
          "Paste text, Markdown or HTML into a sheet and it is typeset into a document you can listen to.",
          "For paper, scan pages with the camera: the scanner rectifies them, runs on-device text recognition, and saves a searchable PDF.",
          "Open the book, press Play, choose a speed, and lock the phone.",
        ],
        p: [
          "DOCX, ODT, FB2, XHTML, DRM-free MOBI and AZW files open as documents or books, and web articles come in by URL. DRM files are rejected with a message. Each word lights up as it is spoken when you look at the screen, in page view or in reader mode.",
        ],
      },
      {
        h: "Queueing the trip",
        list: [
          "Up Next: Play next from a book menu, drag to reorder in the listen deck, then Play all to narrate across items.",
          "End of document can continue with the next unread item on the same shelf.",
          "A sleep timer at 15, 30 or 60 minutes, or the end of the chapter, stops playback without reaching for the phone.",
          "A pronunciation dictionary stores how names and terms should be said, for one book or all of them.",
        ],
      },
      {
        h: "What this page does not claim",
        p: [
          "This page describes features only. It makes no claim that commute listening makes anyone read more, remember more, or learn faster. Apple's built-in Speak Screen, under Settings > Accessibility > Read & Speak, is a free way to try read-aloud listening before installing anything; Booklark is for when you want your own files in a library, Lock Screen chapter and speed controls, offline voices, and a remembered place at the exact word.",
        ],
      },
      {
        h: "Cost",
        p: [
          "Booklark is free to download, and the free plan includes 60 minutes of read-aloud a week. Booklark Plus, the one optional plan at $9.99 a month, raises read-aloud to 1,200 minutes a week. There are no other plans.",
        ],
      },
    ],
    faq: [
      ["What Lock Screen controls does it have?", "Speed from 1x to 3x and next or previous track skip by chapter on the Lock Screen, plus Now Playing controls with a 30-second skip and scrub bar, and background audio with the phone locked."],
      ["Can I listen without a connection?", "Yes. Eight Kokoro voices are bundled and run on the device, and Read it tonight can render a whole book to cached speech in advance."],
      ["Where does it resume after I stop?", "At the exact word where narration stopped, even across launches, with a resume banner on open naming where you left off."],
      ["Can I use books and PDFs I already have?", "Yes. Import PDF, EPUB and other files from Files, AirDrop, the share sheet or by dropping them on Home, paste text to typeset it, or scan paper pages into a searchable PDF. DRM files are rejected with a message."],
      ["Can I queue several books for one trip?", "Yes. Up Next plays items back to back with Play all, and a finished document can continue with the next unread item on the same shelf."],
      ["How much does Booklark cost?", "It is free to download, with 60 minutes of read-aloud a week. The one optional plan, Booklark Plus, is $9.99 a month."],
    ],
  },
  {
    slug: "listen-to-books-you-own",
    title: "Listen to books you own on iPhone: free download, one optional plan",
    h1: "Listen to books you own, on iPhone",
    description: "Hear PDFs and ebooks you already own read aloud on iPhone, offline, with word highlighting. Free download and what is free versus Booklark Plus at $9.99 a month, stated plainly.",
    kicker: "Guide",
    lede: "An audiobook app tied to a subscription catalogue only plays what the catalogue carries. The books you already own as files are a different library: this page is about listening to those on iPhone, and it states the pricing plainly — what is free, what the one optional plan adds, and where a catalogue service would still fit better.",
    ref: "om2-b-w216",
    sections: [
      {
        h: "Full disclosure, and an honest word about subscriptions",
        p: [
          "I made Booklark, so this page is written by a maker, not a neutral magazine. If you want a performed recording of a title you do not own as a file, a subscription audiobook library is a reasonable place to look. This page covers the opposite case: files you already have.",
          "Booklark reads any book, PDF or article out loud and highlights every word as it goes.",
          "On the word subscription, plainly: Booklark is free to download, and importing, reading and scanning cost nothing. Read-aloud itself is metered — the free plan includes 60 minutes a week, and Booklark Plus at $9.99 a month raises that to 1,200 minutes a week. So a claim of no subscription ever required would not be honest for daily listening, and this page does not make it. What is true is narrower: no separate audiobook-library subscription is involved in listening to your own files. There is no catalogue membership to buy access to books you already hold.",
        ],
      },
      {
        h: "Free versus Plus, exactly",
        table: {
          head: ["", "Free download", "Booklark Plus, $9.99 a month"],
          rows: [
            ["Download and reading", "Free: import, read, scan paper pages, highlight and take notes", "Same app, no separate catalogue subscription"],
            ["Read-aloud time", "60 minutes a week", "1,200 minutes a week, shown as Unlimited"],
            ["Voices and offline listening", "8 bundled Kokoro voices run on the device, offline from the first play", "Same bundled voices, more weekly minutes"],
            ["Picture in Picture sentence video", "Not included", "Included"],
            ["Live Activity and Dynamic Island with Ask", "Not included", "Included"],
            ["Hands-free Hey lark and AirPods gestures", "Not included", "Included"],
            ["Reading list, streak and review widgets", "Not included", "Included. The Daily Goal widget is free."],
          ],
        },
        note: "Booklark Plus is the one optional plan at $9.99 a month. There are no other plans. Details from the app itself.",
      },
      {
        h: "Your files become the listening library",
        list: [
          "Import PDF and EPUB from the file picker, AirDrop, the share sheet, or by dropping a file on Home; on Mac, Cmd-O works too.",
          "DOCX, ODT, FB2 and XHTML typeset as articles; DRM-free MOBI, AZW and AZW3 open as books; CBZ comics open as page images; Markdown and HTML import as well.",
          "Web articles come in by URL, and text shared from another app goes to Read later through the share extension.",
          "Paste text, Markdown or HTML and it is typeset into a document you can listen to.",
          "Paper pages scan with the camera into searchable PDFs, and scanned or image-only PDFs go through on-device text recognition.",
          "OPDS catalogs — Gutenberg, Standard Ebooks, a Calibre content server, or any OPDS 1 or 2 feed — can be browsed, searched and downloaded into your library.",
        ],
        p: [
          "The honest limit: DRM files are rejected with a message. Booklark does not strip a lock from a file, so check that your copy is a DRM-free file before relying on it.",
        ],
      },
      {
        h: "Listening to your own files",
        list: [
          "Each word lights up as it is spoken, in page view or in reader mode, with a Follow voice toggle to scroll by hand while the voice continues.",
          "Speed runs from 1x to 3x, with sentence skip, a 30-second skip, a scrubber with a time estimate, and Lock Screen speed and chapter controls.",
          "A sleep timer at 15, 30 or 60 minutes or the end of the chapter, and a pronunciation dictionary for names the voice gets wrong.",
          "Word-exact resume across launches, with a resume banner on open and handoff carrying the same word between iPhone, iPad and Mac.",
          "Read it tonight renders a whole book to cached speech in the current voice and speed. It reads the file aloud in the app; it does not hand you a separate audio file to keep.",
        ],
      },
      {
        h: "Where this is the wrong fit",
        p: [
          "A synthetic on-device voice is not a performed recording, and the roster is eight bundled Kokoro voices plus downloadable models. If a cast performance of a bestseller is what you want, and you do not hold the text as a file, a subscription audiobook library fits better. Booklark also runs only on iPhone, iPad, Mac and Apple Watch.",
        ],
      },
      {
        h: "Cost",
        p: [
          "Booklark is free to download. The free plan includes 60 minutes of read-aloud a week, and importing, reading and scanning are free. Booklark Plus, the one optional plan at $9.99 a month, raises read-aloud to 1,200 minutes a week and adds the Plus features in the table above. There are no other plans, and no separate audiobook-library subscription is involved either way.",
        ],
      },
    ],
    faq: [
      ["Do I need a subscription to listen to my own books?", "No subscription is required to download the app or import and read your files. Read-aloud on the free plan is metered at 60 minutes a week; Booklark Plus at $9.99 a month raises it to 1,200 minutes a week. No separate audiobook-library subscription is involved."],
      ["What does Booklark Plus add?", "More read-aloud time — 1,200 minutes a week instead of 60 — plus Picture in Picture sentence video, Live Activity, hands-free Hey lark, AirPods gestures and the reading list, streak and review widgets."],
      ["Can it listen to PDFs I already own?", "Yes. Import PDFs you hold as files, and they read aloud offline with each word highlighted as it is spoken. Scanned PDFs go through on-device text recognition first."],
      ["Will it open a DRM-locked ebook?", "No. DRM-free MOBI, AZW and AZW3 files open, and DRM files are rejected with a message."],
      ["Does it work offline on iPhone?", "Yes. Eight Kokoro voices are bundled in the app and run on the device, so narration works offline from the first play."],
      ["Which devices does it run on?", "iPhone, iPad, Mac and Apple Watch."],
    ],
  },
  {
    slug: "epub-audiobook-app-ios",
    title: "EPUB audiobook app for iPhone and iPad: your own EPUBs, offline, word by word",
    h1: "An EPUB audiobook app for iOS",
    description: "Hear EPUBs you already own read aloud on iPhone and iPad: on-device voices that work offline, word-by-word highlighting and exact-word resume. Free versus Booklark Plus, stated plainly.",
    kicker: "Guide",
    lede: "An EPUB audiobook app for iOS does one job: it turns an EPUB file you already have into something you listen to. This page is about that job — playing your own EPUBs offline with the words lit as they are spoken and your place kept to the exact word — and it states the metering plainly: what the free plan covers, and what the one optional plan adds.",
    ref: "om2-b-w217",
    sections: [
      {
        h: "Full disclosure, and an honest word about free",
        p: [
          "I made Booklark, so this page is written by a maker, not a neutral magazine. If you want a performed recording from an audiobook catalogue, that is a different purchase and this page will say where it fits better.",
          "Booklark reads any book, PDF or article out loud and highlights every word as it goes.",
          "Plainly on cost: Booklark is free to download, and importing and reading are free. Read-aloud time is metered. The free plan includes 60 minutes a week; Booklark Plus, the one optional plan at $9.99 a month, raises that to 1,200 minutes a week. There is no unlimited free listening, and this page does not claim otherwise. The table below states exactly what is free and what Plus adds.",
        ],
      },
      {
        h: "What an EPUB audiobook app has to do",
        list: [
          "Open your EPUB file. Booklark typesets EPUBs into books at import, and EPUB books open in reader mode as clean, restyleable text.",
          "Need a DRM-free file. A read-aloud app needs the text itself, so store-locked DRM files are rejected with a message rather than failing silently. Public-domain and DRM-free copies you exported yourself are the ordinary case.",
          "Voice the book on the device. Eight Kokoro neural voices ship inside the app and run on the device, so the first play works offline — in airplane mode included. English is bundled; Spanish, French, Japanese and Mandarin voices download on first use, and the voice follows the page language.",
          "Keep the words in front of you while they are spoken, and keep your place to the exact word when you stop.",
        ],
      },
      {
        h: "Free versus Plus, exactly",
        table: {
          head: ["", "Free download", "Booklark Plus, $9.99 a month"],
          rows: [
            ["Download, import and reading", "Free: import EPUBs and other files, read, scan paper pages, highlight and take notes", "Same app"],
            ["Read-aloud time", "60 minutes a week", "1,200 minutes a week, shown as Unlimited"],
            ["Offline voices", "8 bundled Kokoro voices run on the device, offline from the first play", "Same bundled voices, more weekly minutes"],
            ["Picture in Picture sentence video", "Not included", "Included"],
            ["Live Activity and Dynamic Island with Ask", "Not included", "Included"],
            ["Hands-free Hey lark and AirPods gestures", "Not included", "Included"],
            ["Reading list, streak and review widgets", "Not included", "Included. The Daily Goal widget is free."],
          ],
        },
        note: "Booklark Plus is the one optional plan at $9.99 a month. There are no other plans. The weekly allowance resets each week. Details from the app itself.",
      },
      {
        h: "Listening offline, screen off",
        list: [
          "Narration continues in the background with the phone locked, with Lock Screen speed control from 1x to 3x and next or previous track skip by chapter.",
          "Now Playing and remote commands cover play and pause, a 30-second skip and a scrub bar; AirPlay can route the audio to another speaker.",
          "Read it tonight renders a whole book to cached speech in the current voice and speed, in the background while charging. It plays the book aloud inside the app; it does not hand you a separate audio file to keep.",
          "Cached speech size is shown per item and can be deleted per item or all at once.",
          "A sleep timer at 15, 30 or 60 minutes, or the end of the chapter, stops playback without reaching for the phone.",
        ],
      },
      {
        h: "Follow the words, keep your place",
        list: [
          "Each word lights up as it is spoken, in page view or in reader mode. The Follow voice toggle stops auto-scroll while narrating, so you can scroll by hand and the voice continues.",
          "Word-exact resume across launches: stop mid-sentence, come back days later, and narration picks up at that word. A resume banner on open names where you left off, and a marker sits on the last spoken word.",
          "Handoff carries the same page and word between iPhone, iPad and Mac, and narration keeps playing after the reader closes, with a Home Listening card to play, pause and reopen at the spoken word.",
          "Speed runs from 1x to 3x, with sentence skip and a scrubber that estimates time remaining.",
          "A pronunciation dictionary stores how character names and invented words should be said, for one book or all of them.",
        ],
      },
      {
        h: "Getting your EPUBs in",
        steps: [
          "Download Booklark from the App Store. It is free to download.",
          "Import the EPUB from the file picker, AirDrop or the share sheet. On Mac, drop it on Home or press Cmd-O.",
          "Or browse OPDS catalogs — Project Gutenberg, Standard Ebooks, your own Calibre content server, or any OPDS 1 or 2 feed — search, download, and the book lands in your library.",
          "Open the book and press Play. Pick a bundled voice and a speed, then lock the phone if you like.",
        ],
        p: [
          "PDF, DOCX, ODT, FB2, XHTML, DRM-free MOBI and AZW files, Markdown and HTML open too, and web articles come in by URL. DRM files are rejected with a message.",
        ],
      },
      {
        h: "Where this is the wrong fit",
        p: [
          "A synthetic on-device voice is not a performed recording, and the bundled roster is eight Kokoro voices plus downloadable models. If a cast performance of a bestseller is what you want, an audiobook catalogue fits better. Booklark runs only on iPhone, iPad, Mac and Apple Watch, and it does not strip a DRM lock from a file — check that your copy is DRM-free before relying on it.",
        ],
      },
      {
        h: "Cost",
        p: [
          "Booklark is free to download. The free plan includes 60 minutes of read-aloud a week, and importing and reading are free. Booklark Plus, the one optional plan at $9.99 a month, raises read-aloud to 1,200 minutes a week and adds the Plus features in the table above. There are no other plans.",
        ],
      },
    ],
    faq: [
      ["Can I listen to my own EPUBs on iPhone offline?", "Yes, with a DRM-free EPUB. Eight Kokoro voices are bundled in the app and run on the device, so playback works offline from the first play, with the phone locked."],
      ["Does it highlight words as it reads?", "Yes. Each word lights up as it is spoken, in page view and in reader mode, and a Follow voice toggle lets you scroll by hand while the voice continues."],
      ["Where does it resume when I stop?", "At the exact word where narration stopped, even across launches, with a resume banner on open. Handoff carries the same word to iPad or Mac."],
      ["Is Booklark free?", "It is free to download, with 60 minutes of read-aloud a week. Booklark Plus, the one optional plan at $9.99 a month, raises that to 1,200 minutes a week. It is not unlimited free listening."],
      ["Will it open a DRM-locked EPUB?", "No. DRM files are rejected with a message. Use a DRM-free copy of the book."],
      ["Does it make an audio file I can keep?", "No. Read it tonight renders a whole book to cached speech inside the app, in the current voice and speed. It does not export a separate audio file."],
    ],
  },
  {
    slug: "listen-to-articles-offline-iphone",
    title: "Listen to articles offline on iPhone: save by URL, play from a queue",
    h1: "Listen to articles offline on iPhone",
    description: "Save articles by URL or the share sheet, then listen offline on iPhone from an Up Next queue: on-device voices, cached speech, exact-word resume, no connection needed underground.",
    kicker: "Guide",
    lede: "The usual way to hear an article on iPhone needs the page loaded and the tab kept open. This page is about the other setup: save the article first, by URL or the share sheet, then listen offline from a queue — on the subway, on a plane, with the phone locked. For the built-in one-article-at-a-time route, see our guide to having articles read aloud on iPhone.",
    ref: "om2-b-w217",
    sections: [
      {
        h: "Full disclosure, and what offline means here",
        p: [
          "I made Booklark, so this page is written by a maker, not a neutral magazine. It describes features you can check yourself in the app. Safari Listen to Page is a free built-in way to hear one loaded article; the setup below is for a saved list you play without a connection.",
          "Booklark reads any book, PDF or article out loud and highlights every word as it goes.",
          "Saving an article needs a connection once. Listening does not: the voices run on the device, so a saved article plays underground or in airplane mode.",
        ],
      },
      {
        h: "Why the loaded-tab route runs out",
        p: [
          "Safari Listen to Page reads the article in the open tab. There is no queue, the page has to load over a connection, and closing the tab closes the article. That is fine for one news story at your desk. It does not survive a tunnel, and it leaves nowhere to keep a highlight or a note.",
          "The offline setup separates the two moments: fetch and save while you have signal, then listen later from your library, in order, with your place kept.",
        ],
      },
      {
        h: "Save articles before you lose signal",
        steps: [
          "Download Booklark from the App Store. It is free to download.",
          "In Safari, Mail or any app, tap Share and choose Booklark. The link goes to Read later, and shared files open the book import flow.",
          "Or paste a URL. Booklark fetches X posts, Substack, Medium and ordinary web pages, falling back to a reader service or the Wayback Machine when a page will not load directly.",
          "From Control Center, Add Clipboard Link saves a copied URL without opening the app.",
          "Text pasted in — plain text, Markdown or HTML — is typeset into a document you can listen to the same way.",
        ],
      },
      {
        h: "Offline playback, phone locked",
        list: [
          "Eight Kokoro neural voices are bundled in the app and run on the device, so saved articles play with no Wi-Fi or mobile data. English is bundled; Spanish, French, Japanese and Mandarin voices download on first use, and the voice follows the page language.",
          "Cached speech size is shown per item, and cached audio can be deleted per item or all at once.",
          "Narration continues in the background with the phone locked, with Lock Screen speed control from 1x to 3x and next or previous track skip by chapter.",
          "Now Playing and remote commands cover play and pause, a 30-second skip and a scrub bar; AirPlay can route the audio elsewhere.",
          "Speed in the app runs from 1x to 3x, with sentence skip and a scrubber that estimates how long an essay will take.",
          "A sleep timer at 15, 30 or 60 minutes, or the end of the document, stops playback hands-free.",
        ],
      },
      {
        h: "The Up Next queue",
        list: [
          "Play next from any item menu adds an article to Up Next; drag to reorder in the listen deck, then Play all narrates across the queued items back to back.",
          "End of document can continue with the next unread item on the same shelf, with a five-second countdown you can cancel.",
          "Siri playback: say Read next article, Play my queue, or Read followed by a title to start narration.",
          "Each word lights up as it is spoken when you look at the screen, and a pronunciation dictionary fixes names the voice gets wrong.",
        ],
      },
      {
        h: "Your place, kept to the word",
        list: [
          "Word-exact resume across launches: an article stopped halfway picks up at the same word, with a resume banner on open naming where you left off.",
          "Handoff carries the same page and word between iPhone, iPad and Mac.",
          "Highlights come in five tagged colors with notes, and highlights and notes export as Markdown. The Lock Screen bookmark command marks the sentence being spoken while the phone stays in your pocket.",
          "Confidential mode keeps text and audio on the device and blocks cloud sources. Your library syncs through your own iCloud Drive.",
        ],
      },
      {
        h: "Cost",
        p: [
          "Safari Listen to Page is part of iOS and free for one loaded page at a time. Booklark is free to download, and the free plan includes 60 minutes of read-aloud a week, which covers several long reads; saving articles and reading them cost nothing. Booklark Plus, the one optional plan at $9.99 a month, raises read-aloud to 1,200 minutes a week. There are no other plans. For the step-by-step for the built-in route and for Substack and Medium by URL, see our guide to having articles read aloud on iPhone.",
        ],
      },
    ],
    faq: [
      ["How do I listen to articles offline on iPhone?", "Save them first: share the link to Booklark, paste the URL, or use Control Center Add Clipboard Link. The bundled Kokoro voices run on the device, so saved articles play offline with the phone locked."],
      ["Can I queue several articles?", "Yes. Up Next takes items with Play next, reorders by dragging in the listen deck, and Play all narrates across them. A finished article can continue with the next unread item on the same shelf."],
      ["Does it work on Substack and Medium?", "Yes. Booklark fetches Substack, Medium and X posts by URL, as well as ordinary web pages, falling back to a reader service or the Wayback Machine when a page will not load directly."],
      ["Where does it resume if I stop underground?", "At the exact word where narration stopped, even across launches, with a resume banner on open. Handoff carries the same word to iPad or Mac."],
      ["Is Booklark free?", "It is free to download, with 60 minutes of read-aloud a week. Booklark Plus, the one optional plan at $9.99 a month, raises that to 1,200 minutes a week."],
      ["How is this different from Safari Listen to Page?", "Listen to Page plays one loaded tab over a connection. Saving to Booklark keeps the article in your library, queues several to play back to back, and plays offline with word highlighting and resume."],
    ],
  },
  {
    slug: "read-pdf-aloud-on-mac",
    title: "How to read a PDF aloud on Mac, with word highlighting",
    h1: "How to read a PDF aloud on Mac",
    description: "Press Play on a PDF on Mac and hear it read aloud with each word highlighted: drop the file or press Cmd-O, use keyboard shortcuts, and pick up at the same word on iPhone or iPad.",
    kicker: "Guide",
    lede: "A Mac already has accessibility features that speak text, and for a paragraph or two they may be enough. For a whole PDF you want to listen to at your desk, with the words lit as they are spoken and your place kept when you walk away, there is a Mac reader app for it built for longer documents. This page is about that setup, including the Mac keyboard shortcuts and the honest limits of the Mac build.",
    ref: "om2-b-w218",
    sections: [
      {
        h: "Full disclosure",
        p: [
          "I made Booklark, so this page is written by a maker, not a neutral magazine. It describes features you can check yourself in the app, and it says plainly where the Mac build differs from the iPhone and iPad build.",
          "Booklark reads any book, PDF or article out loud and highlights every word as it goes.",
        ],
      },
      {
        h: "The built-in Mac options, honestly",
        p: [
          "macOS includes accessibility features under System Settings > Accessibility, including Spoken Content for speaking selected text and VoiceOver for reading the screen. They are free, already on your Mac, and a fair first test of whether listening to a page suits you. Their limit for this job is the same as on iPhone: they speak what is on screen, page by page, without a library, a queue, or a memory of the exact word where you stopped in a long document. For a short passage that is enough. For a paper, a chapter or a whole report, most people want the document itself in a reader that keeps their place.",
        ],
      },
      {
        h: "Read a PDF aloud on Mac with Booklark",
        steps: [
          "Download Booklark from the App Store. It is free to download. The same app and the same bundle run on iPhone, iPad and Mac.",
          "Import the PDF on your Mac by dropping it on Home, pressing Cmd-O in the file picker, or opening it in place. Files also arrive by AirDrop and the share sheet.",
          "Open the PDF and press Play. Pick a voice and a speed anywhere from 1x to 3x.",
          "Follow the highlighted word while you work, or look away and just listen. Press Cmd-Shift-R for reader mode, which reflows the PDF into clean text blocks.",
          "Stop when you need to. Narration resumes at the exact word where it stopped, on this Mac or handed off to your iPhone or iPad.",
        ],
        p: [
          "For the iPhone step-by-step, including the free Speak Screen route, see our guide to reading a PDF aloud on iPhone. This page covers the Mac setup and the shortcuts that come with it.",
        ],
      },
      {
        h: "Mac shortcuts and a second document",
        list: [
          "Cmd-O opens the import picker, and dropping a file on Home imports it.",
          "Cmd-Shift-R switches to reader mode, where the PDF is reflowed into resizeable text you can restyle.",
          "Cmd-F searches the document, and Cmd-N, Cmd-M and Cmd-T are reader shortcuts on the Mac build.",
          "Side by side: open a second document next to the first on Mac, for example a paper next to its source material.",
          "The Mac Catalyst build has keyboard shortcuts, and it does not have head gestures, Live Activity or MLX. Those are iPhone features, stated here so the Mac scope is exact.",
        ],
      },
      {
        h: "One library, Mac and iPhone together",
        p: [
          "Booklark is one app bundle across iPhone, iPad and Mac, and your library syncs through your own iCloud Drive, with nearby peer sync over MultipeerConnectivity as well. A PDF you import on your Mac is in the same library on your phone, with the same highlights and notes.",
          "Handoff carries the same page and word between devices, and word-exact resume works across launches: stop mid-sentence at your desk, open the book on your iPhone later, and narration picks up at that word. A resume banner on open names where you left off, and a marker sits on the last spoken word.",
        ],
      },
      {
        h: "What else opens, and how the voice sounds",
        list: [
          "PDF and EPUB import on Mac the same way, dropping files on Home or pressing Cmd-O. EPUBs are typeset into books at import and open in reader mode.",
          "DOCX, ODT, FB2 and XHTML typeset as articles. DRM-free MOBI, AZW and AZW3 open as books. CBZ comics open as page images. Markdown and HTML import too, and web articles come in by URL.",
          "Paste text, Markdown or HTML into a sheet and it is typeset into a document you can listen to.",
          "Eight Kokoro neural voices ship inside the app and run on the device, so the first play works offline. English is bundled. Spanish, French, Japanese and Mandarin voices download on first use, and the voice follows the page language.",
          "References, footnotes and equations are skipped, and citation numbers like [19] are left out by default, so a paper reads like prose at your desk.",
          "A pronunciation dictionary fixes names and terms the voice gets wrong, set for one book or all of them.",
        ],
      },
      {
        h: "Scanned PDFs on Mac",
        p: [
          "An image-only PDF has no text inside, so no voice can read it until text recognition runs. Booklark runs OCR on image-only PDFs on the device, and Live Text selection then works on scanned pages, so you can highlight, search and listen to them like any other PDF. For the full how-to, see our guide to reading a scanned PDF aloud.",
          "Scanning paper with the camera is an iPhone and iPad step: the VisionKit scanner straightens pages and saves a searchable PDF on that device. That scan then syncs through your iCloud library to your Mac, where it reads aloud the same way. This page does not claim a camera scan on the Mac itself.",
        ],
      },
      {
        h: "Where the Mac build is the wrong fit",
        p: [
          "Booklark runs only on iPhone, iPad, Mac and Apple Watch, with one bundle and one library. If you also read on Windows or Android, a cross-platform reader fits better. The Mac Catalyst build has no head gestures, no Live Activity and no MLX, as noted above. DRM files are rejected with a message rather than opened, so check that your copy is a DRM-free file before relying on it.",
        ],
      },
      {
        h: "Free versus Plus, exactly",
        table: {
          head: ["", "Free download", "Booklark Plus, $9.99 a month"],
          rows: [
            ["Download, import and reading on Mac", "Free: import PDFs and other files, read, highlight and take notes", "Same app"],
            ["Read-aloud time", "60 minutes a week", "1,200 minutes a week, shown as Unlimited"],
            ["Offline voices", "8 bundled Kokoro voices run on the device, offline from the first play", "Same bundled voices, more weekly minutes"],
            ["Picture in Picture sentence video", "Not included", "Included"],
            ["Live Activity and Dynamic Island with Ask", "Not included; also not part of the Mac Catalyst build", "Included on iPhone"],
            ["Hands-free Hey lark and AirPods gestures", "Not included", "Included on iPhone"],
            ["Reading list, streak and review widgets", "Not included", "Included. The Daily Goal widget is free."],
          ],
        },
        note: "Booklark Plus is the one optional plan at $9.99 a month. There are no other plans. The weekly allowance resets each week. Details from the app itself.",
      },
      {
        h: "Cost",
        p: [
          "Booklark is free to download, and the free plan includes 60 minutes of read-aloud a week. Importing, reading and scanning on iPhone or iPad cost nothing. Booklark Plus, the one optional plan at $9.99 a month, raises read-aloud to 1,200 minutes a week and adds the Plus features in the table above. There are no other plans.",
        ],
      },
    ],
    faq: [
      ["Can my Mac read a PDF aloud?", "Yes. Import the PDF by dropping it on Home or pressing Cmd-O, press Play, and each word lights up as it is spoken. Cmd-Shift-R switches to reader mode for reflowed text."],
      ["Is Booklark on Mac the same app as on iPhone?", "Yes. It is one app bundle, org.dicyaninlabs.vellum, across iPhone, iPad and Mac Catalyst, with one library synced through your own iCloud Drive."],
      ["Will my place carry from Mac to iPhone?", "Yes. Narration resumes at the exact word where it stopped, and handoff carries the same page and word between Mac, iPhone and iPad."],
      ["What is different on the Mac build?", "The Mac Catalyst build has keyboard shortcuts such as Cmd-O, Cmd-Shift-R and Cmd-F, plus a second document side by side. It has no head gestures, no Live Activity and no MLX."],
      ["Can it read a scanned PDF on Mac?", "Image-only PDFs go through on-device text recognition, then read aloud with word highlighting. Scanning paper with the camera is done on iPhone or iPad, and the searchable PDF syncs to your Mac library."],
      ["Is Booklark free on Mac?", "It is free to download, with 60 minutes of read-aloud a week. Booklark Plus, the one optional plan, is $9.99 a month and raises that to 1,200 minutes a week."],
    ],
  },
  {
    slug: "hear-scanned-pages-aloud",
    title: "How to hear scanned pages aloud: choosing an app",
    h1: "How to hear scanned pages aloud",
    description: "Photograph a paper page and hear it read aloud offline: scan with the camera, on-device OCR to a searchable PDF, then listening with every word highlighted. Includes the free Live Text select-test and the honest limits.",
    kicker: "Guide",
    lede: "A paper page has no audio in it, and a photograph of one has no text in it either. To hear it, an app has to do two jobs: recognize the letters on the device, then speak them. Here are the routes people actually have for that job, how to test whether recognition will work on your page before you commit to anything, and where scanning stops and listening starts.",
    ref: "om2-b-w219",
    sections: [
      {
        h: "Full disclosure",
        p: [
          "I made Booklark, so this page is written by a maker, not a neutral magazine. It describes features you can check yourself in the app, and it says plainly where the limits are.",
          "Booklark reads any book, PDF or article out loud and highlights every word as it goes.",
        ],
      },
      {
        h: "The choice, in plain terms",
        table: {
          head: ["Route", "What it does with a scanned page", "Where it stops"],
          rows: [
            ["iPhone Live Text and Speak Screen", "Free and already on the device: recognize text in a photo, then speak what is on screen", "One page or passage at a time, with no library, queue or memory of where you stopped"],
            ["A scanner that ends at a searchable PDF", "Straightens the photographed pages and saves a searchable file", "You still need something else to read that file aloud, page furniture and all"],
            ["Booklark: scan, recognize, then listen", "Camera scanner rectifies the pages and runs on-device OCR to a searchable PDF in your library, then reads it aloud offline with word highlighting", "Read-aloud time is metered, and OCR quality depends on how the page was scanned"],
          ],
        },
        p: [
          "For a single photographed page, the built-in route is a fair test and costs nothing. The app earns its place when the pages keep coming: a chapter scanned in one go, kept in a library, heard with the screen off, and resumed at the exact word where you stopped.",
        ],
      },
      {
        h: "Try the Live Text select-test first",
        p: [
          "Before choosing any app, test the page itself. Open your photo of the page in Photos and long-press a word. If a single word selects, the on-device text recognition reads that page well, and OCR in an app will work from the same recognition. If nothing selects, or the whole page selects as one block, the photo is the problem: shoot it again flatter, in even light, with the page filling the frame. That test costs nothing and tells you more about your page than any app description can.",
          "The same test works after scanning. A scanned page in Booklark supports Live Text selection, so you can highlight a word on it, add a note, search the document, and use Define or Explain, just as on a born-digital PDF.",
        ],
      },
      {
        h: "Hear scanned pages aloud with Booklark",
        steps: [
          "Download Booklark from the App Store. It is free to download, and scanning and text recognition work on the free plan.",
          "Scan the paper pages with the camera scanner. It finds the page edges, straightens them, runs OCR on the device, and saves a searchable PDF to your library. Pages you already photographed import the same way image-only PDFs do.",
          "Wait through the preparing step while OCR and the voice load. Progress shows as it works.",
          "Press Play, pick a voice and a speed anywhere from 1x to 3x, and follow the highlighted word or just listen. Narration keeps playing with the screen locked.",
          "Stop when you need to. It resumes at the exact word where it stopped.",
        ],
        p: [
          "If you already have a scanned PDF file rather than paper to photograph, that is a different starting point: our guide to reading a scanned PDF aloud covers importing that file. This page is about choosing the route from paper page to listening.",
        ],
      },
      {
        h: "Heard aloud offline",
        p: [
          "Recognition on scanned pages runs on your device, and the eight bundled Kokoro voices run on your device too, so the first play works offline with no connection. OCR repair cleans the recognized text before it is spoken, and references, footnotes and equations are skipped, so a scanned article reads as prose rather than page furniture.",
          "Your library syncs through your own iCloud Drive, so a page scanned on iPhone or iPad is in the same library on your other devices, with the same highlights and notes.",
        ],
      },
      {
        h: "Honest limits",
        list: [
          "OCR quality varies. Even light, a flat page and a full-frame photo help; shadows across the gutter, small print, handwriting and decorative type all raise the error rate. If the select-test fails on a word, the spoken text will fail there too.",
          "The voice reads the recognized text as it stands, errors included. When a name or term is misread or mispronounced again and again, rescan the page, or fix the pronunciation in the pronunciation dictionary.",
          "DRM files are rejected with a message rather than opened. A page you scan yourself becomes your own searchable PDF; a DRM-protected ebook file still will not open in Booklark.",
          "Read-aloud time is metered on the free plan, as set out below. Scanning and importing are not the metered part.",
        ],
      },
      {
        h: "Free versus Plus, exactly",
        table: {
          head: ["", "Free download", "Booklark Plus, $9.99 a month"],
          rows: [
            ["Scanning paper pages and OCR to a searchable PDF", "Free", "Same app"],
            ["Importing scanned or image-only PDFs and photos of pages", "Free", "Same app"],
            ["Read-aloud time", "60 minutes a week", "1,200 minutes a week, shown as Unlimited"],
            ["Offline voices", "8 bundled Kokoro voices run on the device, offline from the first play", "Same bundled voices, more weekly minutes"],
          ],
        },
        note: "Booklark Plus is the one optional plan at $9.99 a month. There are no other plans. The weekly allowance resets each week. Details from the app itself.",
      },
      {
        h: "Cost",
        p: [
          "Booklark is free to download, and the free plan includes 60 minutes of read-aloud a week. Scanning paper pages, importing scanned PDFs and reading cost nothing. Booklark Plus, the one optional plan at $9.99 a month, raises read-aloud to 1,200 minutes a week. There are no other plans.",
        ],
      },
    ],
    faq: [
      ["Can I hear a photographed paper page read aloud?", "Yes. Scan the pages with the camera scanner in Booklark, which straightens them, runs OCR on the device and saves a searchable PDF, then press Play and follow the highlighted word. Pages already photographed import as image-only files and get the same recognition."],
      ["How do I know OCR will work on my page?", "Use the Live Text select-test: open the photo in Photos and long-press a word. If one word selects, recognition reads that page well. If nothing selects, reshoot flatter and in even light before scanning."],
      ["Does it work offline?", "Yes. Text recognition on scanned pages runs on the device, and the eight bundled Kokoro voices run on the device, so scanned pages read aloud without a connection."],
      ["What happens when OCR misreads a word?", "The voice speaks the recognized text as it stands, so errors are heard as written. Rescan in better light for a cleaner page, and use the pronunciation dictionary for names and terms the voice keeps getting wrong."],
      ["Can Booklark open a DRM ebook and read it aloud?", "No. DRM files are rejected with a message rather than opened. Scanning paper pages yourself creates a searchable PDF in your library, which is a different thing from opening a DRM file."],
      ["Is Booklark free for scanned pages?", "It is free to download, and scanning, importing and reading cost nothing. The free plan includes 60 minutes of read-aloud a week. Booklark Plus, the one optional plan, is $9.99 a month and raises that to 1,200 minutes a week."],
    ],
  },
  {
    slug: "elevenreader-alternative",
    title: "ElevenReader alternative for iPhone, iPad and Mac (2026)",
    h1: "ElevenReader alternative for iPhone, iPad and Mac",
    description: "An honest ElevenReader alternative: Booklark reads PDFs, ebooks and articles aloud with offline neural voices on iPhone, iPad and Mac. Voices, offline use, formats and price compared.",
    kicker: "Compare",
    lede: "ElevenReader, from ElevenLabs, has one of the largest voice libraries of any reading app. If you would rather have voices that run on your own device from the first play, a reader built around long PDFs and textbooks, or a native Mac app, Booklark is worth a look. Competitor facts below come from ElevenReader's own App Store and pricing pages.",
    sections: [
      {
        h: "What ElevenReader offers",
        p: [
          "According to ElevenReader's App Store listing and pricing pages (checked December 2026), it runs on iPhone, iPad, Android and the web. It reads books, PDFs, ePubs, documents and article links aloud with 1,000+ AI voices in 30+ languages, including celebrity and licensed voices, and you can design your own narrator. Text highlighting follows the narration, speed runs from 0.25x to 4x, and there is a sleep timer, a pronunciation dictionary, bookmarks and notes, CarPlay and Home Screen widgets. It can also read from Kindle, Google Play Books and Wattpad.",
          "There is a free tier with limits. Paid plans are listed as Plus at $10 a month and Ultra at $11 a month, with hour packs sold as add-ons. Offline listening is part of Ultra, with an hours-based cap. The listing says there is no audio export.",
          "If voice variety is what you care about most, ElevenReader is hard to beat.",
        ],
      },
      {
        h: "Side by side",
        table: {
          head: ["", "Booklark", "ElevenReader"],
          rows: [
            ["Platforms", "iPhone, iPad, Mac, Apple Watch", "iPhone, iPad, Android, web"],
            ["Voices", "8 Kokoro neural voices bundled; Spanish, French, Japanese, Mandarin on first use; larger on-device models optional", "1,000+ AI voices, 30+ languages, celebrity voices, voice design"],
            ["Offline", "Yes, voices run on the device from the first play", "Ultra plan, hours-based cap"],
            ["Word highlight", "Yes", "Yes"],
            ["Formats", "PDF, EPUB, DOCX, ODT, FB2, DRM-free MOBI/AZW, CBZ, Markdown, HTML, web articles", "Books, PDFs, ePubs, docs, article links; Kindle, Google Play Books, Wattpad"],
            ["Scanned pages (OCR)", "Yes, on device", "Not stated"],
            ["Study tools", "Quizzes, flash cards, Anki export", "Not stated"],
            ["Price", "Free download, 60 min read-aloud a week; Booklark Plus $9.99 a month", "Free tier with limits; Plus $10 a month, Ultra $11 a month"],
          ],
        },
        note: "ElevenReader details as stated on its App Store listing and pricing pages, December 2026. Check its pages for current plans and prices.",
      },
      {
        h: "Where Booklark is different",
        p: [
          "Booklark ships eight Kokoro neural voices inside the app. They run on your iPhone, iPad or Mac, so read-aloud works in airplane mode on the free plan with no download step. Larger on-device voice models are available in Voice settings, and a pronunciation dictionary lets you respell a word for one book or all of them.",
          "It is built for long documents. It skips references, footnotes and equations, runs on-device text recognition on scanned PDFs, and scans paper pages with the camera into searchable PDFs. Each word lights up as it is spoken, speed runs from 1x to 3x, and narration resumes at the exact word across launches. It can quiz you every few pages and turn missed questions into review cards that export to Anki.",
          "Booklark also has a native Mac app, so the same library and reading position follow you from iPhone to iPad to Mac.",
        ],
      },
      {
        h: "Who should stay with ElevenReader",
        list: [
          "You want the widest choice of voices, celebrity narrators or a custom voice you design.",
          "You listen in many languages beyond the five Booklark offers.",
          "You use Android or want to listen to Kindle, Google Play Books or Wattpad titles.",
          "You listen in the car with CarPlay.",
        ],
        p: ["If you mostly read PDFs, textbooks and DRM-free ebooks on Apple devices and want offline voices on a free tier, try Booklark alongside it and compare the same chapter in both."],
      },
    ],
    faq: [
      ["Is there a free ElevenReader alternative?", "Booklark is free to download, with 60 minutes of offline read-aloud a week. ElevenReader also lists a free tier with limits."],
      ["Does Booklark work offline like ElevenReader?", "Yes. Booklark's voices run on the device from the first play on every plan. ElevenReader lists offline listening as part of its Ultra plan, with an hours-based cap."],
      ["Does Booklark have as many voices as ElevenReader?", "No. Booklark bundles eight English Kokoro voices, with Spanish, French, Japanese and Mandarin voices on first use. ElevenReader lists 1,000+ voices in 30+ languages."],
      ["Is Booklark on Android?", "No. Booklark runs on iPhone, iPad, Mac and Apple Watch."],
      ["How much does Booklark cost?", "It is free to download. The one optional plan, Booklark Plus, is $9.99 a month for 1,200 minutes of read-aloud a week."],
    ],
    ref: "seo-elevenreader-alternative",
  },
  {
    slug: "readwise-reader-alternative",
    title: "Readwise Reader alternative for iPhone, iPad and Mac (2026)",
    h1: "Readwise Reader alternative for listening",
    description: "A fair Readwise Reader alternative for people who mostly listen: Booklark reads articles, PDFs and ebooks aloud with offline voices, highlights, review cards and Obsidian export.",
    kicker: "Compare",
    lede: "Readwise Reader is a powerful read-later app and highlight hub. If what you mostly do is listen to articles, PDFs and books, and you want offline voices, word highlighting and a free tier, Booklark may suit you better. Competitor facts come from Readwise's own App Store listing and pages.",
    sections: [
      {
        h: "What Readwise Reader offers",
        p: [
          "According to Readwise Reader's App Store listing and pages (checked December 2026), Reader saves web articles, newsletters, RSS feeds, Twitter threads, PDFs and EPUBs, and imports from Pocket, Instapaper, Feedly and Inoreader. It has synced highlights, Ghostreader AI for summaries, definitions and chat with a document, full-text search, offline reading, reading themes and footnote popups. Highlights export to Obsidian, Notion, Roam, Evernote and Logseq, and Readwise adds spaced-repetition review.",
          "Text-to-speech uses 16 English lifelike voices, with a sleep timer. Reader runs on iPhone, iPad, Android, the web, desktop and browser extensions.",
          "Reader is not sold alone. It comes with Readwise Full, listed at $12.99 a month, with a 30-day free trial and no permanent free tier.",
        ],
      },
      {
        h: "Side by side",
        table: {
          head: ["", "Booklark", "Readwise Reader"],
          rows: [
            ["Platforms", "iPhone, iPad, Mac, Apple Watch", "iPhone, iPad, Android, web, desktop, browser extensions"],
            ["Saves", "Web articles by URL or share sheet, PDFs, EPUB, DOCX, MOBI and more", "Articles, newsletters, RSS, Twitter threads, PDFs, EPUBs"],
            ["Read aloud", "8 offline Kokoro voices, word highlight, 1x to 3x, Up Next queue", "16 English lifelike voices, sleep timer"],
            ["Scanned pages (OCR)", "Yes, on device", "Not stated"],
            ["Highlight export", "Markdown notes, Obsidian zip, annotated PDF", "Obsidian, Notion, Roam, Evernote, Logseq"],
            ["Review", "Quizzes, FSRS flash cards, daily highlight resurfacing, Anki export", "Spaced repetition via Readwise"],
            ["Price", "Free download, 60 min read-aloud a week; Booklark Plus $9.99 a month", "Readwise Full $12.99 a month; 30-day trial, no free tier"],
          ],
        },
        note: "Readwise details as stated on its App Store listing and pages, December 2026. Check its pages for current plans and prices.",
      },
      {
        h: "Where Booklark is different",
        p: [
          "Booklark is a reader that reads aloud first. Eight Kokoro neural voices run on the device, so articles and books play offline from the first play. Each word lights up as it is spoken. Up Next queues articles and documents to play back to back, and Siri can play your queue or read the next article.",
          "Save an article by URL or from the share sheet, or import PDFs, EPUBs, Word documents and DRM-free MOBI files. Scanned PDFs go through on-device text recognition. Highlights and notes export as Markdown, or as a zip of one Obsidian note per book, and you can import Kindle My Clippings.txt.",
          "For remembering what you read, Booklark resurfaces five past highlights a day, quizzes you every few pages, and turns missed questions into FSRS review cards that export to Anki.",
        ],
      },
      {
        h: "Who should stay with Readwise Reader",
        list: [
          "You read newsletters and RSS feeds in the same app as your articles.",
          "You send highlights to Notion, Roam, Evernote or Logseq.",
          "You use Android, Windows or a browser extension as well as Apple devices.",
          "You want AI chat and summaries inside every document you save.",
        ],
        p: ["If you mostly listen, on Apple devices, and want offline voices with a free tier, Booklark is the one to try."],
      },
    ],
    faq: [
      ["Is there a free alternative to Readwise Reader?", "Booklark is free to download, with 60 minutes of read-aloud a week. Readwise lists a 30-day trial and no permanent free tier."],
      ["Can Booklark save web articles?", "Yes. Paste a URL or use the share sheet, and the article goes to Read later. Booklark does not read RSS feeds or newsletters."],
      ["Can I export Booklark highlights to Obsidian?", "Yes. Bulk export creates a zip with one Obsidian note per book. Notes also export as Markdown."],
      ["Does Booklark read articles aloud offline?", "Yes. Its voices run on the device, so saved articles play without a connection."],
      ["How much does Booklark cost?", "It is free to download. The one optional plan, Booklark Plus, is $9.99 a month."],
    ],
    ref: "seo-readwise-reader-alternative",
  },
  {
    slug: "instapaper-alternative",
    title: "Instapaper alternative for listening to articles (2026)",
    h1: "Instapaper alternative for listening to articles",
    description: "An honest Instapaper alternative for people who listen: Booklark reads saved articles, PDFs and ebooks aloud with offline neural voices and word highlighting on iPhone, iPad and Mac.",
    kicker: "Compare",
    lede: "Instapaper is a clean, long-running read-later app, and it is inexpensive. If you mostly listen to what you save, and want offline voices, word highlighting and the same app for PDFs and books, Booklark is an alternative worth trying. Competitor facts come from Instapaper's App Store listing and published pricing.",
    sections: [
      {
        h: "What Instapaper offers",
        p: [
          "According to Instapaper's App Store listing and published pricing (checked December 2026), it saves articles with one tap from other apps and shows them in a clean offline text view with font, theme and spacing controls. It has highlights and notes, folders, sorting by popularity, date or length, PDF support, a Home Screen widget, and scheduled delivery to Kindle. Text-to-speech gained AI voices in December 2025, with more voices and languages added in October 2026.",
          "There is a free tier. Premium is listed at $5.99 a month and adds unlimited notes, a text-to-speech playlist, full-text search and a permanent archive. Instapaper runs on iPhone, iPad, Android and the web.",
        ],
      },
      {
        h: "Side by side",
        table: {
          head: ["", "Booklark", "Instapaper"],
          rows: [
            ["Platforms", "iPhone, iPad, Mac, Apple Watch", "iPhone, iPad, Android, web"],
            ["Save articles", "URL or share sheet to Read later", "One-tap save from other apps"],
            ["Read aloud", "8 offline Kokoro neural voices, word highlight, 1x to 3x", "Text-to-speech with AI voices"],
            ["Play a queue", "Up Next, Play all, free", "TTS playlist in Premium"],
            ["Books and PDFs", "PDF, EPUB, DOCX, DRM-free MOBI and more, OCR on scanned pages", "PDF support"],
            ["Kindle delivery", "No", "Yes, scheduled"],
            ["Price", "Free download, 60 min read-aloud a week; Booklark Plus $9.99 a month", "Free tier; Premium $5.99 a month"],
          ],
        },
        note: "Instapaper details as stated on its App Store listing and published pricing, December 2026. Check its pages for current plans and prices.",
      },
      {
        h: "Where Booklark is different",
        p: [
          "Booklark reads aloud with eight Kokoro neural voices that run on the device, so saved articles play in airplane mode. Each word lights up as it is spoken, and narration keeps going with the screen locked, with Lock Screen controls, a sleep timer and 30-second skip.",
          "Up Next lines up articles and documents to play back to back, and at the end of one item Booklark can continue with the next unread item on the same shelf. Siri can play your queue or read your next article.",
          "The same library holds PDFs, textbooks and DRM-free ebooks. Scanned PDFs are recognized on the device, and reader mode offers 11 typefaces, including OpenDyslexic and Atkinson Hyperlegible, on the free plan.",
        ],
      },
      {
        h: "Who should stay with Instapaper",
        list: [
          "You mainly read rather than listen, and want the simplest read-later app.",
          "You send articles to a Kindle on a schedule.",
          "You use Android or read in a web browser.",
          "You want the lowest monthly price for a read-later service.",
        ],
      },
    ],
    faq: [
      ["What is a good Instapaper alternative for listening?", "Booklark reads saved articles aloud with offline neural voices and word highlighting, and queues them with Up Next. It is free to download."],
      ["Can Booklark save articles from Safari?", "Yes. Use the share sheet or paste a URL, and the article goes to Read later."],
      ["Does Booklark send articles to Kindle?", "No. Instapaper lists scheduled Kindle delivery."],
      ["Is Booklark on Android?", "No. Booklark runs on iPhone, iPad, Mac and Apple Watch."],
      ["How much does Booklark cost?", "It is free to download, with 60 minutes of read-aloud a week. The one optional plan, Booklark Plus, is $9.99 a month."],
    ],
    ref: "seo-instapaper-alternative",
  },
  {
    slug: "matter-alternative",
    title: "Matter alternative for iPhone, iPad and Mac (2026)",
    h1: "Matter alternative for listening",
    description: "A fair Matter alternative: Booklark reads articles, PDFs and ebooks aloud with offline neural voices, word highlighting and a free tier on iPhone, iPad and Mac.",
    kicker: "Compare",
    lede: "Matter is a polished read-later app with newsletters, feeds and listening built in. If your listening also covers PDFs, textbooks and ebooks, or you want voices that run offline on the free plan, Booklark is an alternative. Competitor facts come from Matter's App Store listing.",
    sections: [
      {
        h: "What Matter offers",
        p: [
          "According to Matter's App Store listing (checked December 2026), its free tier includes an uncapped read-later library. It parses articles for easy reading, syncs newsletters including through a Gmail connection, follows writers and RSS feeds, has topic feeds, unlimited tags, full-text search, themes and fonts, unlimited highlights and notes, Send to Kindle, Quote Shots for sharing passages, and resume across devices.",
          "HD text-to-speech and the AI Co-Reader are part of Premium. The listing shows several paid tiers, including Pro, Premium and Patron. Matter runs on iPhone and iPad (iOS 26 and later), Mac with Apple silicon, Vision Pro and the web.",
        ],
      },
      {
        h: "Side by side",
        table: {
          head: ["", "Booklark", "Matter"],
          rows: [
            ["Platforms", "iPhone, iPad, Mac, Apple Watch", "iPhone, iPad, Mac (M1 and later), Vision Pro, web"],
            ["Articles", "URL or share sheet to Read later", "Read-later library, newsletters, RSS, writer follows"],
            ["Read aloud", "8 offline Kokoro voices on every plan, word highlight", "HD text-to-speech in Premium"],
            ["Books and PDFs", "PDF, EPUB, DOCX, DRM-free MOBI and more, OCR on scanned pages", "Not listed"],
            ["Sharing passages", "Quote reel videos and share cards", "Quote Shots"],
            ["Study tools", "Quizzes, flash cards, Anki export", "AI Co-Reader in Premium"],
            ["Price", "Free download, 60 min read-aloud a week; Booklark Plus $9.99 a month", "Free tier; several paid tiers"],
          ],
        },
        note: "Matter details as stated on its App Store listing, December 2026. Check its pages for current plans and prices.",
      },
      {
        h: "Where Booklark is different",
        p: [
          "Read-aloud is on the free plan. Eight Kokoro neural voices run on the device, so articles and books play offline from the first play, with each word lit as it is spoken. Speed runs from 1x to 3x, with a sleep timer, Lock Screen controls and word-exact resume.",
          "Booklark is a full reader for long documents too: PDFs, textbooks and DRM-free ebooks, with on-device text recognition for scanned pages and skipping of references, footnotes and equations.",
          "A highlight can be shared as a six-second quote video or a poster card, and highlights come back as a daily swipe deck you can turn into review cards.",
        ],
      },
      {
        h: "Who should stay with Matter",
        list: [
          "You read newsletters and follow writers and RSS feeds in one place.",
          "You want an uncapped free read-later library and mostly read rather than listen.",
          "You use the web or Vision Pro as part of your reading.",
          "You send articles to a Kindle.",
        ],
      },
    ],
    faq: [
      ["Is there a Matter alternative with free text-to-speech?", "Booklark's read-aloud is on the free plan, with 60 minutes a week and offline voices. Matter lists HD text-to-speech in Premium."],
      ["Can Booklark read newsletters?", "Booklark does not sync newsletters or RSS feeds. You can save any article by URL or the share sheet."],
      ["Does Booklark run on Mac?", "Yes. Booklark runs on iPhone, iPad, Mac and Apple Watch."],
      ["Can Booklark read PDFs and books aloud too?", "Yes. It reads PDF, EPUB, DOCX, DRM-free MOBI and more, and recognizes text on scanned pages on the device."],
      ["How much does Booklark cost?", "It is free to download. The one optional plan, Booklark Plus, is $9.99 a month."],
    ],
    ref: "seo-matter-alternative",
  },
  {
    slug: "pdf-expert-alternative",
    title: "PDF Expert alternative for reading PDFs aloud (2026)",
    h1: "PDF Expert alternative for reading and listening",
    description: "An honest PDF Expert alternative for people who read more than they edit: Booklark reads PDFs aloud offline, with free on-device OCR, highlights and notes, on iPhone, iPad and Mac.",
    kicker: "Compare",
    lede: "PDF Expert is one of the most complete PDF editors on Apple devices. If you mostly read PDFs rather than edit them, and you want them read aloud, Booklark is a different kind of tool that may fit better. Competitor facts come from PDF Expert's App Store listing.",
    sections: [
      {
        h: "What PDF Expert offers",
        p: [
          "According to PDF Expert's App Store listing (checked December 2026), Readdle's app reads large PDFs, and lets you highlight, underline, add sticky notes and draw with Apple Pencil. It edits text and images, fills forms and signs, merges, splits and reorders pages, redacts, password-protects, and converts to Word, Excel, PowerPoint and images. OCR is a Premium feature. It also has whole-PDF translation, AI chat and summary, and sync through Readdle Docs, iCloud, Dropbox, Google Drive and OneDrive.",
          "It is a free download with in-app purchases, including Premium listed at $49.99. It runs on iPhone, iPad, Mac and Vision Pro, and holds a 4.67 rating from more than 216,000 ratings on the US App Store.",
        ],
      },
      {
        h: "Side by side",
        table: {
          head: ["", "Booklark", "PDF Expert"],
          rows: [
            ["Platforms", "iPhone, iPad, Mac, Apple Watch", "iPhone, iPad, Mac, Vision Pro"],
            ["Read aloud", "Yes, 8 offline Kokoro voices, word highlight", "Not listed"],
            ["OCR on scanned PDFs", "Yes, on device, free plan", "Premium"],
            ["Annotate", "Highlights, underline, notes, pen marks; annotated PDF export", "Highlights, notes, Apple Pencil, shapes, stamps"],
            ["Edit, sign, merge, redact", "No", "Yes"],
            ["Other formats", "EPUB, DOCX, DRM-free MOBI, web articles and more", "Converts PDF to Word, Excel, PowerPoint, images"],
            ["Price", "Free download, 60 min read-aloud a week; Booklark Plus $9.99 a month", "Free download; Premium $49.99 in-app purchase"],
          ],
        },
        note: "PDF Expert details as stated on its App Store listing, December 2026. Check its listing for current plans and prices.",
      },
      {
        h: "Where Booklark is different",
        p: [
          "Booklark is a PDF reader that reads aloud. Eight Kokoro neural voices run on the device, so a PDF plays offline from the first play. Each word lights up as it is spoken, references, footnotes and equations are skipped, and reader mode reflows a PDF into text with 11 typefaces, 7 themes and a line focus ruler.",
          "Image-only and scanned PDFs go through on-device text recognition on the free plan, and the camera scanner turns paper pages into searchable PDFs. You can highlight with five tagged highlighters, add notes, and share a copy of the PDF with your marks written as standard annotations.",
          "For study, it quizzes you every few pages, jumps to Abstract, Methods, Results and Conclusion in papers, and turns missed questions into review cards that export to Anki.",
        ],
      },
      {
        h: "Who should stay with PDF Expert",
        list: [
          "You edit text in PDFs, fill forms or sign documents.",
          "You merge, split, redact or password-protect files.",
          "You convert PDFs to Word, Excel or PowerPoint.",
          "You sync PDFs with Dropbox, Google Drive or OneDrive.",
        ],
        p: ["Many people keep both: an editor for the paperwork, and Booklark for the reading and listening."],
      },
    ],
    faq: [
      ["Is there a PDF Expert alternative that reads PDFs aloud?", "Booklark reads PDFs aloud with offline neural voices and word highlighting on iPhone, iPad and Mac. It is free to download."],
      ["Can Booklark edit or sign PDFs?", "No. Booklark is for reading, listening and marking up. PDF Expert lists editing, form filling and signing."],
      ["Is OCR free in Booklark?", "Yes. On-device text recognition for scanned and image-only PDFs works on the free plan. PDF Expert lists OCR in Premium."],
      ["Can I export my highlights from Booklark?", "Yes. You can share a copy of the PDF with your marks as standard annotations, export notes as Markdown, or export an Obsidian zip."],
      ["How much does Booklark cost?", "It is free to download. The one optional plan, Booklark Plus, is $9.99 a month."],
    ],
    ref: "seo-pdf-expert-alternative",
  },
  {
    slug: "notebooklm-alternative",
    title: "NotebookLM alternative for audio overviews on iPhone, iPad and Mac (2026)",
    h1: "NotebookLM alternative for turning documents into podcasts",
    description: "A fair NotebookLM alternative: Booklark turns a PDF or book into a 2 or 3 host podcast with page cites, and also reads the full text aloud offline, on iPhone, iPad and Mac.",
    kicker: "Compare",
    lede: "NotebookLM, now listed on the App Store as Gemini Notebook, made AI audio overviews popular. If you want podcast-style episodes of a paper or book next to a reader that can also read the full text aloud, offline, Booklark offers paper to podcast inside the same app. Competitor facts come from NotebookLM's App Store listing and Google's help pages.",
    sections: [
      {
        h: "What NotebookLM offers",
        p: [
          "According to its App Store listing and Google's help pages (checked December 2026), NotebookLM chats with your uploaded sources and cites them. It makes Audio Overviews (podcast-style discussions), Video Overviews, flashcards, quizzes, mind maps, study guides, briefing documents and FAQs. Sources can be PDFs, Google Docs and Slides, web pages and YouTube videos, and you can join an audio discussion interactively. Notebooks can be shared.",
          "It is a free download with usage limits by tier, and paid Google AI plans as in-app purchases. It runs on iPhone, iPad, Android and the web, and holds a 4.86 rating from more than 66,000 ratings on the US App Store.",
        ],
      },
      {
        h: "Side by side",
        table: {
          head: ["", "Booklark", "NotebookLM"],
          rows: [
            ["Platforms", "iPhone, iPad, Mac, Apple Watch", "iPhone, iPad, Android, web"],
            ["Podcast from a document", "2 or 3 hosts; Deep dive, Brief, Critique, Debate; 4, 9 or 16 minutes", "Audio Overviews, interactive audio"],
            ["Cites the source", "Each line links to the page it draws on", "Chat answers cite sources"],
            ["Full text read aloud", "Yes, word by word, 8 offline Kokoro voices", "Not listed"],
            ["Plays offline", "Finished episodes and read-aloud play offline", "Not stated"],
            ["Study tools", "Quizzes, FSRS flash cards, Anki export", "Flashcards, quizzes, mind maps, study guides"],
            ["Sources", "One document per episode: PDF, EPUB, DOCX, articles and more", "Many sources per notebook, including YouTube"],
          ],
        },
        note: "NotebookLM details as stated on its App Store listing and Google's help pages, December 2026.",
      },
      {
        h: "How paper to podcast works in Booklark",
        p: [
          "Open a document and make a podcast. Pick 2 or 3 hosts, each with a personality (Host, Expert, Skeptic, Newcomer, Storyteller, Professor or Wit) and a voice you can preview. Choose a format, Deep dive, Brief, Critique or Debate, a length of about 4, 9 or 16 minutes, and an optional focus line.",
          "The script is written by a cloud AI model, and Booklark asks your permission first, naming what is sent and who receives it. The voices are Booklark's on-device Kokoro voices, so a finished episode plays offline. The transcript follows the spoken word, each line carries a chip for the page it draws on, and a spoken number that the document does not print is marked on its line.",
          "When the episode ends, the same app reads the actual text aloud with word highlighting, quizzes you every few pages and keeps your highlights and review cards.",
        ],
      },
      {
        h: "Who should stay with NotebookLM",
        list: [
          "You want one discussion across many sources at once, including YouTube and Google Docs.",
          "You want Video Overviews, mind maps or briefing documents.",
          "You want to join the audio discussion and ask the hosts questions.",
          "You use Android or work mostly in a browser.",
        ],
      },
    ],
    faq: [
      ["What is a NotebookLM alternative for audio overviews on iPhone?", "Booklark's paper to podcast turns a document into a 2 or 3 host episode with page cites, and the same app reads the full text aloud offline."],
      ["Do Booklark podcasts play offline?", "Yes. Once an episode is voiced, it plays without a connection. Writing the script needs a connection and your permission."],
      ["Does Booklark send my document to an AI service?", "Only for podcasts and stories, and only after you allow it. The prompt names what is sent and who receives it, and Confidential mode blocks it."],
      ["Can Booklark combine many sources into one podcast?", "No. Each episode is made from one document. NotebookLM works across many sources in a notebook."],
      ["How much does Booklark cost?", "It is free to download, with 60 minutes of read-aloud a week. The one optional plan, Booklark Plus, is $9.99 a month."],
    ],
    ref: "seo-notebooklm-alternative",
  },
  {
    slug: "kindle-read-aloud-alternative",
    title: "Kindle read-aloud alternative for iPhone, iPad and Mac (2026)",
    h1: "Kindle read-aloud alternative",
    description: "An honest look at reading books aloud outside the Kindle app: what Booklark can and cannot open, offline voices for DRM-free ebooks and PDFs, and Kindle highlight import.",
    kicker: "Compare",
    lede: "Kindle is the biggest ebook store, and its app pairs Kindle books with Audible narration. If you want your own DRM-free ebooks, PDFs and documents read aloud with natural voices, Booklark can do that. One thing first: Booklark cannot open books bought in the Kindle store. Competitor facts come from Amazon's App Store listing and pages.",
    sections: [
      {
        h: "What the Kindle app offers",
        p: [
          "According to the Kindle App Store listing and Amazon's pages (checked December 2026), the app is free and books are bought separately. It lets you switch between reading and listening when you own a Kindle book and its Audible audiobook. It offers Kindle+ borrowing, free classics, highlights, notes and bookmarks that sync, reading goals and streaks, a reading ruler, offline downloads, and your own documents and PDFs. Ask this Book answers questions about a book without spoilers (US, English), and Recaps help you pick up a series.",
          "It runs on iPhone, iPad, Mac, Vision Pro, Android and Kindle devices, and holds a 4.9 rating from about 5.9 million ratings on the US App Store.",
        ],
      },
      {
        h: "What Booklark can and cannot read",
        list: [
          "Can: DRM-free EPUB, MOBI, AZW, AZW3 and PRC files, PDFs, Word documents, ODT, FB2, Markdown, HTML and web articles.",
          "Can: public-domain books from Project Gutenberg, Standard Ebooks and other open catalogs, downloaded inside the app.",
          "Can: your Kindle highlights, by importing Kindle's My Clippings.txt file. They are matched by title and located in the book.",
          "Cannot: Kindle store purchases or any DRM-protected file. Booklark rejects DRM files with a message.",
        ],
      },
      {
        h: "Side by side",
        table: {
          head: ["", "Booklark", "Kindle app"],
          rows: [
            ["Platforms", "iPhone, iPad, Mac, Apple Watch", "iPhone, iPad, Mac, Vision Pro, Android, Kindle devices"],
            ["Listening", "Any imported text, 8 offline Kokoro neural voices, word highlight", "Switch between Kindle book and Audible audiobook"],
            ["Kindle store books", "No (DRM)", "Yes"],
            ["Your own files", "PDF, EPUB, DRM-free MOBI/AZW, DOCX and more; OCR on scanned pages", "Own documents and PDFs"],
            ["Study tools", "Quizzes, flash cards, Anki export", "Ask this Book, Recaps"],
            ["Price", "Free download, 60 min read-aloud a week; Booklark Plus $9.99 a month", "Free app; books and audiobooks bought separately"],
          ],
        },
        note: "Kindle details as stated on its App Store listing and Amazon's pages, December 2026.",
      },
      {
        h: "Who should stay with Kindle",
        list: [
          "Your library is Kindle store books, and you want them read aloud with Audible narration.",
          "You borrow through Kindle+ or Prime Reading.",
          "You read on a Kindle device or Android.",
          "You want Ask this Book and Recaps for fiction series.",
        ],
        p: ["If your Kindle books are what you want to hear, the ElevenReader App Store listing says it supports reading from Kindle. Booklark is for the books and documents you hold as files."],
      },
    ],
    faq: [
      ["Can Booklark read my Kindle books aloud?", "No. Kindle store books are DRM-protected, and Booklark rejects DRM files. It reads DRM-free ebooks, PDFs and documents."],
      ["Can I bring my Kindle highlights into Booklark?", "Yes. Import Kindle's My Clippings.txt and Booklark matches highlights by title and locates them in the book."],
      ["Does Booklark read MOBI and AZW files?", "Yes, when they are DRM-free. MOBI, AZW, AZW3 and PRC are typeset as books with their images."],
      ["Does Booklark read aloud offline?", "Yes. Eight Kokoro neural voices ship inside the app and run on the device."],
      ["How much does Booklark cost?", "It is free to download, with 60 minutes of read-aloud a week. The one optional plan, Booklark Plus, is $9.99 a month."],
    ],
    ref: "seo-kindle-read-aloud-alternative",
  },
  {
    slug: "apple-books-read-aloud-alternative",
    title: "Apple Books read-aloud alternative for iPhone, iPad and Mac (2026)",
    h1: "Apple Books read-aloud alternative",
    description: "Want your EPUBs and PDFs read aloud? How Apple Books and Speak Screen compare with Booklark's offline neural voices, word highlighting, sleep timer and OCR.",
    kicker: "Compare",
    lede: "Apple Books is free, well made and already on your iPhone. For reading aloud it relies on audiobooks and the system's Speak Screen. If you want your own EPUBs and PDFs narrated like an audiobook, with natural voices and the spoken word highlighted, Booklark is built for that. Competitor facts come from Apple's App Store listing for Books.",
    sections: [
      {
        h: "What Apple Books offers",
        p: [
          "According to its App Store listing (checked December 2026), Apple Books is free, with books and audiobooks bought per title and Family Sharing for up to five people. It imports DRM-free PDF and EPUB files, has themes, fonts, line and letter spacing, vertical scrolling, reading goals with streaks, and highlights, notes and bookmarks synced with iCloud. Audiobooks play in CarPlay and on Apple Watch. Since 2023, some titles are AI-narrated audiobooks, by publisher opt-in.",
          "For books without an audiobook, reading aloud comes from the system: Spoken Content and Speak Screen. Turn on Speak Screen under Settings > Accessibility > Read & Speak, then swipe down with two fingers from the top of the screen.",
        ],
      },
      {
        h: "Side by side",
        table: {
          head: ["", "Booklark", "Apple Books"],
          rows: [
            ["Read your own EPUB and PDF aloud", "Built in, 8 offline Kokoro neural voices", "Through Speak Screen"],
            ["Word highlight", "Yes, in page view and reader mode", "Speak Screen highlight"],
            ["Sleep timer, speed, skip", "Sleep timer, 1x to 3x, sentence and 30-second skip", "Not listed for your own files"],
            ["Resume", "Exact word, across launches and devices", "Highlights, notes, bookmarks sync with iCloud"],
            ["Scanned pages (OCR)", "Yes, on device", "Not listed"],
            ["Store", "Free public-domain catalogs (Gutenberg, Standard Ebooks)", "Book Store and Audiobook Store"],
            ["Price", "Free download, 60 min read-aloud a week; Booklark Plus $9.99 a month", "Free app; titles bought separately"],
          ],
        },
        note: "Apple Books details as stated on its App Store listing, December 2026.",
      },
      {
        h: "Where Booklark is different",
        p: [
          "Booklark narrates the document itself, like an audiobook. Eight Kokoro neural voices run on the device, with Spanish, French, Japanese and Mandarin voices on first use. Narration keeps playing with the screen locked or the reader closed, with Lock Screen controls, a sleep timer of 15, 30 or 60 minutes or the end of the chapter, and resume at the exact word.",
          "It reads more than EPUB and PDF: DOCX, ODT, FB2, DRM-free MOBI and AZW, Markdown, HTML and web articles. Scanned PDFs are recognized on the device, and references, footnotes and equations are skipped. A pronunciation dictionary fixes names a voice gets wrong.",
          "Reader mode offers 11 typefaces including OpenDyslexic and Atkinson Hyperlegible, 7 themes and a line focus ruler, all on the free plan.",
        ],
      },
      {
        h: "Who should stay with Apple Books",
        list: [
          "You buy books and audiobooks and want them in one Apple app.",
          "You share purchases with your family.",
          "You listen to audiobooks in CarPlay.",
          "You only need a page read now and then, and Speak Screen is enough.",
        ],
        p: ["Booklark and Apple Books can sit side by side: open the same DRM-free EPUB in both and use whichever fits the moment."],
      },
    ],
    faq: [
      ["Can Apple Books read my EPUB aloud?", "Apple Books relies on the system's Speak Screen for books without an audiobook. Booklark narrates EPUBs and PDFs with offline neural voices, a sleep timer and word highlighting."],
      ["Can Booklark open books bought in Apple Books?", "Only DRM-free files. Booklark rejects DRM-protected books with a message."],
      ["Does Booklark work offline?", "Yes. Its voices run on the device from the first play."],
      ["Does Booklark run on Mac?", "Yes. Booklark runs on iPhone, iPad, Mac and Apple Watch."],
      ["How much does Booklark cost?", "It is free to download, with 60 minutes of read-aloud a week. The one optional plan, Booklark Plus, is $9.99 a month."],
    ],
    ref: "seo-apple-books-read-aloud-alternative",
  },
  {
    slug: "blinkist-alternative",
    title: "Blinkist alternative for listening to whole books (2026)",
    h1: "Blinkist alternative for whole books",
    description: "An honest Blinkist alternative for people who want the full book, not a summary: Booklark reads your ebooks, PDFs and free classics aloud offline, with quizzes to help you remember.",
    kicker: "Compare",
    lede: "Blinkist is popular for 15-minute book summaries in audio and text. If you would rather hear the whole book, or turn your own documents into short audio briefs, Booklark takes a different approach. Competitor facts come from Blinkist's App Store listing and published pricing guides.",
    sections: [
      {
        h: "What Blinkist offers",
        p: [
          "According to Blinkist's App Store listing and published pricing guides (checked December 2026), Blinkist offers 15-minute book summaries, called Blinks, each in audio and text, with curated playlists by topic, highlights, offline downloads, sending to Kindle and sync across devices. The free plan includes one summary a day. A Pro plan adds Blinkist AI, which summarizes web pages, podcasts, videos, your own PDFs and YouTube links.",
          "It runs on iPhone, Android and the web, and holds a 4.8 rating from about 143,000 ratings on the US App Store. Published prices vary by source, so check Blinkist's site for current plans.",
        ],
      },
      {
        h: "Side by side",
        table: {
          head: ["", "Booklark", "Blinkist"],
          rows: [
            ["What you hear", "The full text of your book or document, word by word", "15-minute summaries of books"],
            ["Short audio version", "Paper to podcast: Brief, about 4 minutes, from your own document", "Blinks; Pro summarizes your own PDFs"],
            ["Library", "Your files plus free public-domain catalogs", "Curated summary catalog"],
            ["Offline", "Yes, voices run on the device", "Offline download"],
            ["Remembering", "Quizzes, FSRS flash cards, daily highlights, Anki export", "Highlights, takeaways"],
            ["Platforms", "iPhone, iPad, Mac, Apple Watch", "iPhone, Android, web"],
            ["Price", "Free download, 60 min read-aloud a week; Booklark Plus $9.99 a month", "Free: one summary a day; paid plans vary"],
          ],
        },
        note: "Blinkist details as stated on its App Store listing and published pricing guides, December 2026.",
      },
      {
        h: "Where Booklark is different",
        p: [
          "Booklark does not summarize the books in a catalog. It reads your own books aloud in full: DRM-free EPUB and MOBI, PDFs and documents, plus public-domain books from Project Gutenberg, Standard Ebooks and other open catalogs that you can download inside the app. Eight Kokoro neural voices run on the device, at 1x to 3x speed, so a whole book can fit a commute.",
          "When you want the short version of something you own, paper to podcast turns a document into a 2 or 3 host episode. The Brief format runs about 4 minutes, and each line links to the page it draws on. The script is written by a cloud AI model, with your permission first.",
          "To make it stick, Booklark can quiz you every few pages, turn missed questions into review cards, and resurface five past highlights a day.",
        ],
      },
      {
        h: "Who should stay with Blinkist",
        list: [
          "You want the key ideas of many books you do not own.",
          "You like curated playlists and a daily free pick.",
          "You use Android or the web.",
          "Fifteen minutes per book is the time you have.",
        ],
      },
    ],
    faq: [
      ["Is Booklark a book summary app?", "No. Booklark reads full books and documents aloud. Its paper to podcast feature can make a short episode about a document you have imported."],
      ["Can Booklark read books I already own?", "Yes, if they are DRM-free files such as EPUB, MOBI or PDF. DRM-protected books are rejected with a message."],
      ["Where can I get free books for Booklark?", "Booklark can browse and download public-domain books from Project Gutenberg, Standard Ebooks and other open catalogs."],
      ["Does Booklark work offline?", "Yes. Read-aloud uses voices that run on the device."],
      ["How much does Booklark cost?", "It is free to download, with 60 minutes of read-aloud a week. The one optional plan, Booklark Plus, is $9.99 a month."],
    ],
    ref: "seo-blinkist-alternative",
  },
];
