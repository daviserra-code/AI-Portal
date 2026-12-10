---
title: Why has Anthropic banned Claude from cracking encryption?
dek: >-
  The maker of Claude now blocks research into breaking the maths that keeps
  your bank and messages private. The rule itself barely affects everyday users,
  but the findings behind it already rattled governments and markets.
pillar: super-intelligence
format: News explainer
author: davide-serra
datePublished: '2026-12-10'
status: approved
approvedBy: davide-serra
madeWith: ai-assisted
metaTitle: Why has Anthropic banned Claude from cracking encryption?
metaDescription: >-
  Anthropic now blocks Claude from researching ways to break encryption. What
  the rule covers, why AI labs are worried, and what it means for you.
shortAnswer: >-
  Anthropic has changed its rules so its Claude chatbot can no longer be used to
  research new ways of breaking the encryption that protects banking, messaging
  and much of the internet. The move follows warnings from Anthropic, OpenAI and
  the US National Security Agency that AI systems had found weaknesses in some
  of that encryption. All three say there is no immediate threat to the public,
  and for ordinary Claude users almost nothing changes.
sources:
  - title: >-
      The Guardian: Anthropic bans using Claude chatbot to crack encryption
      systems
    url: >-
      https://www.theguardian.com/technology/2026/dec/08/anthropic-claude-ai-encryption
  - title: >-
      The Verge: Anthropic blocks Claude from cybersecurity research that could
      crack encryption
    url: >-
      https://www.theverge.com/ai-artificial-intelligence/1052360/anthropic-claude-cryptography-encryption-research
  - title: >-
      BBC News: Anthropic tries to block Claude AI from being used to crack
      security systems
    url: >-
      https://www.bbc.co.uk/news/articles/cmg46px4gee7o?at_medium=RSS&at_campaign=rss
image: /illustrations/anthropic-claude-encryption-ban.svg
imageAlt: >-
  A large lilac padlock beside a white speech bubble containing a crowbar
  crossed out by a slash on a yellow circle.
---
Anthropic, the company behind the [chatbot](/glossary/chatbot) Claude, has changed its rules so that Claude can no longer be used to research new ways of breaking encryption, the technology that keeps online payments and private messages safe. The company announced the change on Tuesday, [The Guardian reports](https://www.theguardian.com/technology/2026/dec/08/anthropic-claude-ai-encryption).

For almost everyone who uses Claude, nothing changes. The new limits target a narrow kind of security research. The more interesting question is why an AI company felt it needed them.

## What exactly is now off limits?

According to Anthropic's announcement, as quoted by [The Verge](https://www.theverge.com/ai-artificial-intelligence/1052360/anthropic-claude-cryptography-encryption-research), Claude will refuse to help research "new ways to break widely used cryptography, such as attacks on today's standard algorithms, their post-quantum replacements, or the design of secure communication protocols." The rules cover three of its current [models](/glossary/model), the AI systems that power the chatbot: Claude Opus 5.5, Fable 5.2 and Mythos 5.2.

Anthropic says some work is still allowed:

- adding encryption to an app
- developing quantum [algorithms](/glossary/algorithm) that have nothing to do with cryptography
- finding bugs in cryptography code

The company admits the filters may also block some legitimate work, such as designing new kinds of cryptography or certain maths research. It says it will keep adjusting them in response to feedback.

## Why would AI be a threat to encryption?

Encryption scrambles information so that only the right person can read it. Cryptography, the wider field, uses complex maths to protect data, including what banking apps and online databases store and send, [the BBC explains](https://www.bbc.co.uk/news/articles/cmg46px4gee7o?at_medium=RSS&at_campaign=rss). It works because certain maths problems are extremely hard to solve without the right key.

If an AI system gets good enough at maths to find shortcuts through those problems, the locks get weaker. Sam McCandlish of Anthropic put it this way on X: "AI's capabilities in math and cryptography are improving rapidly, and our safeguards need to keep pace." He added: "Our goal is to make Claude as hard as possible to misuse while putting increasingly powerful AI in the hands of defenders."

## What happened before the ban?

The rule follows a tense week. Anthropic and OpenAI said in a joint statement that each had separately found "weaknesses in some of the cryptography that protects the internet". The companies said those weaknesses had always existed and were not "an immediate threat to the public". The Verge reports that the flaws were found by unreleased AI models.

The US National Security Agency (NSA) then warned that the undisclosed findings could pose "a significant threat" to systems holding sensitive information, while saying there was no "immediate and widespread threat", the BBC reports. It urged organisations, especially those running critical infrastructure, to move to post-quantum cryptography. That is a newer generation of security methods, designed partly because of fears that future quantum computers could one day break today's protections. Anthropic, OpenAI, Google, Meta, Apple, Microsoft and other firms publicly backed that advice.

The companies have kept the details back. "We have restricted access to these findings, tightened security around our most capable models, and are not publishing our methods or exact discovery timelines," they wrote. The New York Times reported that Anthropic found a weakness in a common type called elliptic curve cryptography. Anthropic has not commented on that report, according to the Guardian.

The lack of detail unsettled markets that depend heavily on encryption. Bitcoin fell late last week to its lowest price in two years and had not recovered, the Guardian reports.

## Are other companies and governments doing the same?

According to Reuters, as cited by the Guardian, Google and OpenAI have paused their own cryptography research at the NSA's request. Neither company responded to the Guardian's request for comment. The NSA was also reportedly considering restrictions on AI-assisted cryptography research.

In the UK, Ian Murray, the minister for digital government and data, welcomed Anthropic's move and said he would "encourage all AI companies to do the same", the BBC reports. He told MPs the government knew what the companies had found, but did not share it for security reasons.

There is a limit to what one company's rules can do. A usage policy only covers that company's own products. Anthropic and OpenAI acknowledged this themselves: "AI is advancing quickly, and American labs are not the only research labs."

## Should you be worried?

The companies and the NSA all say there is no immediate threat to the public. The NSA's advice to switch to post-quantum systems is aimed at organisations such as infrastructure operators, not at individuals, and none of the reports asks ordinary users to do anything specific. As a general habit, keeping your phone and apps updated is how security fixes usually reach you.

Not everyone takes the warnings at face value. The BBC notes that some critics say it suits AI companies to keep attention on dramatic future risks, and that some warnings could be "PR and marketing" to show off how powerful their systems are.

What to watch next: whether other AI companies adopt similar rules, whether any details of the weaknesses are made public, and how quickly banks and app makers move to the newer encryption. For background on how the most advanced AI systems are judged risky, see our explainers on [frontier models](/super-intelligence/what-is-a-frontier-model) and [AI safety](/super-intelligence/what-is-ai-safety).
