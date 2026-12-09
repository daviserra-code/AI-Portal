---
title: Why has Anthropic banned Claude from cracking encryption?
dek: >-
  Anthropic says its AI found weaknesses in the maths that keeps the internet
  secure, and it now blocks Claude from hunting for more. Here is what that
  means, and why most people won't notice a thing.
pillar: super-intelligence
format: News explainer
author: davide-serra
datePublished: '2026-12-09'
status: draft
madeWith: ai-assisted
metaTitle: Why Anthropic banned Claude from cracking encryption
metaDescription: >-
  Anthropic now blocks Claude from researching new ways to break encryption.
  What the ban covers, why it came now and what it means for you.
shortAnswer: >-
  Anthropic has changed its rules so its Claude chatbot refuses to help anyone
  research new ways to break the encryption that protects online messages and
  payments. The move follows claims by Anthropic and OpenAI that their AI models
  found weaknesses in some of that encryption, which they say are not an
  immediate threat to the public. For ordinary users nothing changes day to day.
sources:
  - title: >-
      The Verge: Anthropic blocks Claude from cybersecurity research that could
      crack encryption
    url: >-
      https://www.theverge.com/ai-artificial-intelligence/1052360/anthropic-claude-cryptography-encryption-research
  - title: >-
      The Guardian: Anthropic bans using Claude chatbot to crack encryption
      systems
    url: >-
      https://www.theguardian.com/technology/2026/dec/08/anthropic-claude-ai-encryption
image: /illustrations/anthropic-claude-encryption-ban.svg
imageAlt: >-
  A lilac padlock with a thin crack in its side and a small yellow sparkle, next
  to a white speech bubble showing a crowbar crossed out by a pink no-entry
  sign.
---
Anthropic, the company behind the Claude [chatbot](/glossary/chatbot), has changed its rules so that Claude will refuse to help people find new ways to break the encryption that protects the internet. The company announced the change on Tuesday, [the Guardian reports](https://www.theguardian.com/technology/2026/dec/08/anthropic-claude-ai-encryption).

If you use Claude to write emails or plan a holiday, you will not notice any difference. The ban is aimed at a narrow kind of research. But the reason behind it is worth understanding.

## What exactly is banned?

Every AI company has a usage policy: a list of things you are not allowed to use its tools for. According to [The Verge](https://www.theverge.com/ai-artificial-intelligence/1052360/anthropic-claude-cryptography-encryption-research), Anthropic's updated policy blocks research into "new ways to break widely used cryptography, such as attacks on today's standard algorithms, their post-quantum replacements, or the design of secure communication protocols." It applies to three Anthropic [models](/glossary/model): Claude Opus 5.5, Fable 5.2 and Mythos 5.2.

Cryptography is the maths that scrambles information so only the intended person can read it. It sits behind encrypted messaging apps, secure online transactions and cryptocurrency.

Anthropic says the new safeguards are not meant to stop people from:

- adding encryption to an app
- developing quantum [algorithms](/glossary/algorithm) that have nothing to do with cryptography
- finding bugs in cryptography code

The company admits the rules may also block some legitimate work, such as designing new kinds of cryptography or certain maths research. It says it will keep adjusting the safeguards based on feedback.

## Why is this happening now?

Last week Anthropic and OpenAI released a joint statement saying both companies had separately found "weaknesses in some of the cryptography that protects the internet". The Verge reports that the discoveries came from AI models the companies have not yet released. The firms said the weaknesses had always existed and were not "an immediate threat to the public".

After the companies told the US government, the National Security Agency (NSA) advised organisations to speed up their move to post-quantum cryptography. These are newer encryption methods designed to stay secure even against future quantum computers, a different kind of machine that could in theory break some of today's codes. Anthropic, OpenAI, Google, Microsoft, Apple, Meta and other firms publicly backed that advice, according to the two outlets.

The Guardian reports that the NSA was also said to be considering limits on AI-assisted encryption research. Citing Reuters, it adds that Google and OpenAI have paused their own cryptography research at the NSA's request. Neither company responded to the Guardian.

"AI's capabilities in math and cryptography are improving rapidly, and our safeguards need to keep pace," Anthropic co-founder Sam McCandlish wrote on X.

## How worried should anyone be?

The companies have said very little about what they found. In their joint statement they wrote that they had "restricted access to these findings, tightened security around our most capable models, and are not publishing our methods or exact discovery timelines." The New York Times reported that Anthropic found a weakness in a common type called elliptic curve cryptography; Anthropic has not commented on that report.

The silence has had real effects. The Guardian reports that Bitcoin, which relies heavily on encryption, fell to its lowest price in two years late last week and has not recovered.

The companies also hinted that this is not only an American story. "AI is advancing quickly, and American labs are not the only research labs," they wrote. A rule at one company does not bind anyone else.

For now, the practical work of switching to stronger encryption falls on banks, tech firms and app makers, not on individuals. The things to watch are whether the NSA formally restricts this kind of research, whether other AI labs adopt similar rules, and whether the companies ever explain what their models found. For background on why these labs worry about their most powerful systems, see our guides to [frontier models](/super-intelligence/what-is-a-frontier-model) and [AI safety](/super-intelligence/what-is-ai-safety).
