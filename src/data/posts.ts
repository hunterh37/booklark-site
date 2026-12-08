// Blog posts for /blog. Byline: The Booklark Team. Claims match notes/FEATURES.md.
// Style: notes per ~/.claude/ANTICLAUDESPEAK.md. No em dashes, no taglines.
export interface Post { slug: string; title: string; description: string; date: string; minutes: number; body: string }

export const posts: Post[] = [
{
slug: "how-to-read-research-papers-faster",
title: "How to read a research paper faster",
description: "A three-pass method for papers, where time goes when reading is slow, and how to use audio for the passes that suit it.",
date: "2026-12-08",
minutes: 6,
body: `
<p>Most people who read papers for work read them in order, from the abstract to the last reference, at the same speed throughout. That is the slowest way to get what a paper offers. A paper is a reference document with a fixed layout, and the layout tells you where to spend time.</p>

<h2>Read in three passes</h2>
<p>S. Keshav's short note <em>How to Read a Paper</em> (ACM SIGCOMM Computer Communication Review, 2007) describes a method many graduate programs now teach. Each pass has a different goal and a different time budget.</p>
<p><strong>First pass, five to ten minutes.</strong> Read the title, abstract and introduction. Read the section headings and nothing under them. Read the conclusion. Glance at the references and note the ones you recognize. At the end you should be able to say what kind of paper it is, what problem it addresses, and whether its main claim seems plausible. Many papers stop here, and that is the point of the pass.</p>
<p><strong>Second pass, up to an hour.</strong> Read the body, but skip proofs and dense derivations. Look hard at figures and tables, since they often carry the result. Mark references you want to follow. At the end you should be able to summarize the argument and its evidence to a colleague.</p>
<p><strong>Third pass, several hours.</strong> Reconstruct the work. Question each assumption and ask how you would have done it. This pass is for papers you will review, build on or teach.</p>

<h2>Where the time goes</h2>
<p>Slow reading is rarely slow word recognition. It comes from rereading a paragraph after attention drifts, from stopping at every citation, and from starting a paper with no question in mind. Three habits address most of it.</p>
<ul>
<li>Write one question before you start. "Does this method beat the baseline on small datasets?" gives the second pass a target.</li>
<li>Leave citations alone on the first two passes. Mark them and move on.</li>
<li>Stop when the pass is done. A first pass that turns into a full read is how a stack of five papers takes a week.</li>
</ul>

<h2>Which passes suit listening</h2>
<p>The first pass and much of the second are linear prose: an introduction, related work, a discussion. Those sections hold up well as audio, and listening lets you do them on a walk or a commute instead of at a desk. Equations, tables and proofs do not. They need your eyes and your attention at the same time.</p>
<p>That split is how Booklark handles papers. It reads the prose aloud with on-device voices and skips references, footnotes and equations, so a section sounds like a paragraph of text instead of a string of symbols. Each word lights on the page as it is spoken, so when you are at a desk you can follow along and stop at a figure. When a section ends, a short quiz asks what the section claimed, which is a fast check that the pass did its job.</p>

<h2>A routine for a week of papers</h2>
<ol>
<li>Monday: first pass on every paper in the queue. Drop the ones that do not answer your question.</li>
<li>Through the week: second pass on the survivors, prose by ear, figures by eye.</li>
<li>Friday: third pass on the one or two papers that matter most.</li>
</ol>
<p>Five papers handled this way take less time than two read front to back, and you finish with a clearer idea of which ones were worth it.</p>
`},
{
slug: "listening-vs-reading-retention",
title: "Listening vs reading: what the research says about retention",
description: "What studies comparing audio, print and reading while listening found about comprehension and memory, and what that means for learning from audio.",
date: "2026-12-08",
minutes: 7,
body: `
<p>Whether listening to a text counts as reading it is an old argument. The research is narrower than the argument. It tests specific people, specific texts and specific tests, and the results depend on all three.</p>

<h2>For narrative text, the gap is small</h2>
<p>Rogowsky, Calhoun and Tallal (<em>SAGE Open</em>, 2016) gave adults a nonfiction narrative as an audiobook, as an e-book, or as both at once. Comprehension scores did not differ significantly across the three groups. Studies of this kind support the common finding that once a reader decodes words fluently, comprehension of spoken and written language draws on largely the same processes.</p>

<h2>For study material, listening alone often loses</h2>
<p>Results shift when the material is dense and the test is demanding. Daniel and Woody (<em>Computers &amp; Education</em>, 2010) found that students who learned from a podcast scored lower on a later quiz than students who read the same content. Varao Sousa, Carriere and Smilek (<em>Frontiers in Psychology</em>, 2013) found that people who listened to a passage remembered less of it and reported more mind wandering than people who read it silently or aloud.</p>
<p>The likely reasons are practical ones. Print lets you control the pace: you can slow down for a hard sentence, reread it, or look back at a definition. Audio runs at a fixed pace, and a lapse of attention means a missed sentence you may not notice you missed.</p>

<h2>Reading while listening</h2>
<p>A third condition matters for anyone using text-to-speech: seeing and hearing the text together. Research on reading while listening, much of it from second language learning and from reading support for dyslexic and struggling readers, often finds benefits for comprehension, reading rate or vocabulary compared with either channel alone, though effects vary by reader and task. The text gives you something to look back at. The voice keeps the pace steady and carries you past the spots where silent reading stalls.</p>

<h2>What holds regardless of format</h2>
<p>Format effects are modest next to the effect of what you do after reading. Retrieval practice, which means answering questions from memory instead of rereading, has one of the most consistent records in learning research. Roediger and Karpicke (<em>Psychological Science</em>, 2006) found that students who took a recall test after studying a passage remembered much more of it a week later than students who studied it again. Spacing review over days adds to the effect (Cepeda and colleagues, <em>Psychological Bulletin</em>, 2006).</p>

<h2>What this means in practice</h2>
<ul>
<li>Listening is a reasonable way to take in narrative and argument, and a way to read at times you otherwise could not.</li>
<li>For material you need to remember, follow the text while you listen when you can.</li>
<li>Test yourself after each section, in any format, and review what you missed a few days later.</li>
</ul>
<p>Booklark is built on that sequence. It highlights each word as it reads, puts a short quiz at the end of each section, and turns the questions you miss into spaced review cards you can also export to Anki.</p>

<h2>Sources</h2>
<ul class="refs">
<li>Rogowsky, B. A., Calhoun, B. M., &amp; Tallal, P. (2016). Does modality matter? The effects of reading, listening, and dual modality on comprehension. <em>SAGE Open</em>.</li>
<li>Daniel, D. B., &amp; Woody, W. D. (2010). They hear, but do not listen: Retention for podcasted material in a classroom context. <em>Computers &amp; Education</em>.</li>
<li>Varao Sousa, T. L., Carriere, J. S. A., &amp; Smilek, D. (2013). The way we encounter reading material influences how frequently we mind wander. <em>Frontiers in Psychology</em>.</li>
<li>Roediger, H. L., &amp; Karpicke, J. D. (2006). Test-enhanced learning. <em>Psychological Science</em>.</li>
<li>Cepeda, N. J., et al. (2006). Distributed practice in verbal recall tasks. <em>Psychological Bulletin</em>.</li>
</ul>
`},
{
slug: "remember-what-you-read",
title: "How to remember what you read",
description: "Why rereading and highlighting do little for memory, and the two habits that do: testing yourself and spacing review.",
date: "2026-12-08",
minutes: 5,
body: `
<p>Most people finish a book or paper and, a month later, can recall its title and a rough sense of whether they liked it. This is normal. Memory for what we read fades quickly unless we do something with it, and the things people usually do are the ones that help least.</p>

<h2>Rereading and highlighting</h2>
<p>Dunlosky and colleagues reviewed ten common study techniques (<em>Psychological Science in the Public Interest</em>, 2013). They rated rereading and highlighting as low utility. Both feel productive because the text grows familiar, and familiarity is easy to mistake for knowing. A highlight records that a sentence seemed important. It does not put the sentence in memory.</p>

<h2>Test yourself</h2>
<p>The same review rated practice testing as high utility. Answering a question from memory strengthens that memory more than reading the answer again, an effect shown many times since Roediger and Karpicke's 2006 study. The questions do not need to be hard or formal. "What were the three conditions in the experiment?" is enough. Getting an answer wrong and then seeing the right one is also useful, since the correction tends to stick.</p>

<h2>Space it out</h2>
<p>Distributed practice was the other technique rated high utility. Reviewing a fact one day later, then a few days later, then a week or more later, keeps it longer than the same number of reviews done at once. Spaced repetition software schedules this for you, showing each card just before you are likely to forget it.</p>

<h2>A routine that fits ordinary reading</h2>
<ol>
<li>After each chapter or section, answer two or three questions about it without looking.</li>
<li>Turn each question you missed into a flashcard.</li>
<li>Review the cards for a few minutes a day.</li>
</ol>
<p>The hard part is step one. Writing good questions takes time, and most readers skip it. Booklark writes them for you: a short quiz appears at the end of each section, missed answers become review cards on a spaced schedule, and the deck exports to Anki if you already keep your cards there.</p>
<p>Highlights still have a use. They mark where to look when you come back to a text. Booklark keeps five highlight types with notes for that purpose, and leaves remembering to the quiz.</p>
`},
{
slug: "listen-to-pdfs-on-iphone",
title: "How to listen to PDFs on iPhone",
description: "The built-in options for hearing a PDF read aloud on iPhone, where they fall short with papers and scans, and what to look for in an app.",
date: "2026-12-08",
minutes: 5,
body: `
<p>iPhone can read a PDF aloud without any extra app. Whether that works for you depends on the PDF.</p>

<h2>Built-in options</h2>
<p><strong>Speak Screen.</strong> Turn it on in Settings, Accessibility, Spoken Content. Open the PDF and swipe down from the top of the screen with two fingers. iPhone reads what is on screen and turns pages in some apps.</p>
<p><strong>Speak Selection.</strong> In the same settings, turn on Speak Selection, select text and tap Speak. This suits a paragraph, not a chapter.</p>
<p>Both are free and work in most apps. Both read everything on the page, in the order the PDF stores it.</p>

<h2>Where papers go wrong</h2>
<p>An academic PDF is laid out for print. Read straight through by a screen reader, it produces page headers and numbers in the middle of sentences, footnote markers read as numbers, citation brackets, and equations spoken symbol by symbol. Two-column layouts can come out in the wrong order. A scanned PDF has no text at all, only images of pages, so nothing is read.</p>

<h2>What to look for in an app</h2>
<ul>
<li><strong>Clean reading order.</strong> The app should skip headers, footers, references, footnotes and equations so the prose reads as prose.</li>
<li><strong>Text recognition for scans.</strong> Camera scans and image-only PDFs need to become text first, ideally on device.</li>
<li><strong>Offline voices.</strong> Cloud voices fail on planes and trains and send your document to a server.</li>
<li><strong>Word highlighting.</strong> Seeing the word as it is spoken lets you look up from the page and find your place again.</li>
<li><strong>Speed and position.</strong> At least 1x to 2x speed, a skip button and a resume point that survives closing the app.</li>
<li><strong>Lock Screen control.</strong> For walking and driving, playback should run from the Lock Screen.</li>
</ul>

<h2>Booklark</h2>
<p>Booklark was built for this case. It reads PDF, EPUB, DOCX and several other formats with Kokoro neural voices that run on device and work in airplane mode. It skips references, footnotes and equations, runs text recognition on scans, highlights each word as it plays, and goes from 1x to 3x with a sleep timer and 30 second skip. From the Lock Screen you can highlight the sentence you just heard, which is the most useful single control when listening away from a desk.</p>
<p>Reading, highlighting and a weekly allowance of read-aloud minutes are free. Booklark Plus is $9.99 a month.</p>
`},
{
slug: "reading-with-adhd",
title: "Reading with ADHD: making audio and text work together",
description: "Why long reading is hard with ADHD, and practical ways to pair listening with following along so attention has something to hold on to.",
date: "2026-12-08",
minutes: 5,
body: `
<p>Many adults with ADHD describe the same pattern. They read a page, reach the bottom and realize none of it went in. They go back, read it again, and the same thing happens. The problem is rarely understanding the words. It is staying with them.</p>

<h2>Why silent reading is hard to sustain</h2>
<p>Silent reading gives attention very little to hold on to. There is no external pace, no sound and no movement. When attention slips, the eyes keep moving and nothing signals the lapse. Studies of mind wandering during reading find that people often fail to notice their own lapses until well after they start, and lapses are more frequent when the text is difficult or uninteresting.</p>

<h2>Why audio alone is not the whole answer</h2>
<p>Audiobooks help some readers because the voice sets a pace and carries on through the dull parts. But audio has the same weakness in a different form: when attention drifts, the voice keeps going, and finding the missed part means scrubbing back through a timeline.</p>

<h2>Pairing the two</h2>
<p>Reading while listening gives attention two anchors. The voice sets the pace. The text gives you a place to return to, and seeing each word light as it is spoken makes a lapse obvious within a sentence instead of a page. Readers who use text-to-speech this way often say the combination holds them where either alone does not. Effects differ from person to person, so it is worth a week's trial before deciding.</p>

<h2>Practical adjustments</h2>
<ul>
<li><strong>Raise the speed.</strong> A slow voice leaves gaps for attention to wander into. Many listeners settle between 1.3x and 1.8x.</li>
<li><strong>Narrow the page.</strong> A line focus ruler that dims everything except the current line removes the rest of the page as a distraction.</li>
<li><strong>Read in short sections.</strong> Stop at the end of a section, not at a set time.</li>
<li><strong>Check at each stop.</strong> Two or three quick questions after a section tell you whether it went in, before you have read another twenty pages.</li>
<li><strong>Mark without stopping.</strong> A way to highlight the sentence you just heard, without unlocking the phone, keeps you moving.</li>
</ul>

<h2>Booklark</h2>
<p>Booklark includes each of these. Words light as they are read, a line focus ruler dims the rest of the page, speed runs from 1x to 3x, a short quiz follows each section, and the Lock Screen lets you highlight the spoken sentence. Voices run on device, so it works without a connection.</p>
<p>Booklark is a reading tool and not a treatment. If reading has become harder than it used to be, it is worth raising with a clinician.</p>
`},
];
