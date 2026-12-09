---
layout: ../layouts/Legal.astro
title: Privacy policy
description: "What Booklark stores, where, and why. Documents and notes stay on device and in your iCloud Drive."
---
Booklark is made by Dicyanin Labs. This page lists what the app stores, where, and why.

## On your device
Your documents, highlights, notes, quiz answers and review history stay on your device. If you turn on sync, they are stored in your own iCloud Drive, which Apple operates. Dicyanin Labs cannot read them.

The tutor uses Apple Intelligence or a model you download. Its questions and answers are made on your device.

## Account
Reading needs no account. An account is used for read-aloud voices and purchases. It holds:

- your email address, or the anonymous identifier from Sign in with Apple
- a hashed password, if you set one
- your App Store purchase status and monthly voice usage

## Read aloud
When you use a premium voice, the text of the page being read is sent to our server and to ElevenLabs to make the audio. When you clean up a page's text, that text is sent to our server and to a language model provider. Neither is used to train models or kept after the request, apart from short-lived audio caching.

## Questions and voice commands
When you ask a question about a paper, the question and the paper text go to our server and to Anthropic (Claude). When you say "Hey lark" and a command the phone cannot handle on its own, the transcribed words after the wake name and the name of the current screen go to our server and to a language model through OpenRouter. Audio never leaves the device. The app asks before sending anything the first time, and Settings turns it off.

## Podcast and Story (third-party AI)
Podcast and Story are the only features in the App Store version of Booklark that send a document's text to a third-party AI service. Each one asks for your permission in the app before anything is sent, and names what is sent and who receives it. Nothing is sent if you tap Don't Allow.

- What is collected: the title, author and full text of the one document you chose, at the moment you tap Make podcast or Make story. No audio, contacts, location or other documents.
- How: the app sends it over an encrypted connection to our server, which forwards it to OpenRouter (openrouter.ai). OpenRouter passes it to a language model: for Podcast, one made by Google or OpenAI; for Story, ones made by DeepSeek, Alibaba (Qwen), Upstage, Mistral or inclusionAI.
- Use: only to write that podcast script or story. Podcast voices are made on your device. Stories you make are stored on our server so you can open them on your other devices; you can delete them in the app.
- Protection: we choose providers whose terms protect the data at least as much as this policy, and we do not let them use it for advertising. Our server does not keep the document text after the request, apart from the finished script or story.

Turn either one off any time in Settings, Privacy. Confidential mode blocks both.

## What we do not do
No ads, no tracking across apps, no analytics SDKs in the app, no sale of data.

## Cookies
The booklark.app website uses Google Analytics to count visits and actions such as waitlist sign-ups, only after you accept the cookie banner. IP addresses are anonymized and no ad cookies are set. Decline and no analytics cookies are stored; clear site data to change your choice.

## Deleting your data
Delete your account in the app under Settings, Account, Delete account, or see [Delete account](/delete-account). Account data is removed from our servers within 30 days.

## Contact
[hello@booklark.app](mailto:hello@booklark.app)
