---
title: AI labs found weak spots in internet encryption. Should you worry?
dek: >-
  OpenAI and Anthropic say testing of unreleased AI models exposed old flaws in
  the maths that keeps payments and messages private. There is no immediate
  danger, but the switch to newer encryption is being rushed forward.
pillar: super-intelligence
format: News explainer
author: davide-serra
datePublished: '2026-12-06'
status: draft
madeWith: ai-assisted
metaTitle: Should you worry about AI finding flaws in encryption?
metaDescription: >-
  OpenAI and Anthropic say unreleased AI models exposed old flaws in internet
  encryption. What it means, and what ordinary users should do.
shortAnswer: >-
  OpenAI and Anthropic say their researchers, while testing unreleased AI
  models, found weaknesses in some of the encryption that protects the internet.
  The companies and the US National Security Agency say this is not an immediate
  threat to the public, and newer 'post-quantum' encryption is not affected. For
  ordinary users the main advice is to keep devices and apps updated, while
  companies and governments speed up the switch to the newer standards.
sources:
  - title: >-
      Anthropic: Joint statement from Anthropic and OpenAI on recent advances in
      cryptography
    url: 'https://www.anthropic.com/news/joint-statement-cryptography'
  - title: >-
      OpenAI: Joint statement from OpenAI and Anthropic on recent advances in
      cryptography
    url: 'https://openai.com/index/joint-statement-recent-advances-cryptography'
  - title: >-
      The Guardian: Anthropic and OpenAI say they are speeding up implementation
      of AI safeguards
    url: >-
      https://www.theguardian.com/us-news/2026/dec/05/anthropic-openai-encryption-safeguards
  - title: >-
      BBC News: OpenAI and Anthropic say their discovery prompted US encryption
      warning
    url: >-
      https://www.bbc.co.uk/news/articles/ckreg03197ygo?at_medium=RSS&at_campaign=rss
  - title: >-
      The Verge: OpenAI and Anthropic found 'weaknesses' in internet
      cryptography
    url: >-
      https://www.theverge.com/ai-artificial-intelligence/1050928/openai-anthropic-weaknesses-internet-cryptography
image: /illustrations/ai-labs-find-encryption-weaknesses.svg
imageAlt: >-
  A large lilac padlock with a crack running down its side being examined
  through a magnifying glass, while a small yellow padlock stands intact beside
  it.
---
OpenAI and Anthropic, two of the biggest AI companies, say their researchers found weaknesses in some of the cryptography that protects the internet while testing AI [models](/glossary/model) (the systems behind chatbots) that have not yet been released. In a [joint statement](https://www.anthropic.com/news/joint-statement-cryptography) published on 5 December 2026, they said the flaws are not an immediate threat to the public, and that the newer "post-quantum" encryption standards are not affected.

For most people, the practical advice is short: keep your phone, computer and apps updated. The bigger job falls on companies and governments, which are being urged to move to the newer encryption faster.

## What did the companies actually find?

According to the [statement](https://openai.com/index/joint-statement-recent-advances-cryptography), researchers at the two companies found the problems separately, "in recent months". The weaknesses are "in the underlying mathematics and have always existed", they wrote. In other words, AI did not create the flaws. It helped find ones that were already there.

The companies have not said which encryption systems are affected, how the weaknesses work, or exactly when they were found. They say they are deliberately not publishing their methods or their discovery timelines.

The two firms say they reported the findings promptly to the US government and worked with it on "what to disclose and when". [The Verge reports](https://www.theverge.com/ai-artificial-intelligence/1050928/openai-anthropic-weaknesses-internet-cryptography) that they confirmed they were the "frontier SI companies" mentioned in a 2 December announcement by the US National Security Agency (NSA). SI is the US government's term for [super intelligence](/glossary/super-intelligence-si); we explain the label in [SI, AI or AGI?](/super-intelligence/si-ai-or-agi), and what makes a lab "frontier" in [this guide](/super-intelligence/what-is-a-frontier-model).

## What does encryption do, and why does the maths matter?

Encryption scrambles information so that only the intended recipient can read it. It is what stops a card payment, a password or a private message from being read by anyone who intercepts it along the way. The BBC gives bank transfers and WhatsApp conversations as examples.

Encryption works because certain maths problems are extremely hard to solve without a secret key. If someone finds a shortcut through that maths, the lock gets weaker, however well the software around it is built. That is why a flaw "in the underlying mathematics" is taken seriously, even if nobody is exploiting it today.

## How worried should you be?

Everyone involved is urging calm. The companies say there is no immediate threat to the public. According to the [BBC](https://www.bbc.co.uk/news/articles/ckreg03197ygo?at_medium=RSS&at_campaign=rss), the NSA warned on Wednesday that the discoveries could pose "a significant threat" to online security, but stressed there was no "immediate and widespread threat".

In the UK, Downing Street said the country had "some of the strongest defences in the world" and that there was "no imminent risk", while urging people to keep their electronic devices "up to date", the BBC reports. Prime Minister Andy Burnham said he believed "we all need to be concerned" about the speed of AI development, but not "alarmed".

There is one reason for urgency even without an attack today. The Verge reports that the NSA pointed out some bad actors are likely already collecting encrypted information, so they can try to unlock it later. Information that has to stay secret for many years is the most exposed to that kind of patience.

## What is post-quantum cryptography?

Experts have known for some time that future quantum computers, a very different and far more powerful kind of machine, could one day crack today's encryption. The BBC notes that the NSA has been advising organisations for several years to move to post-quantum cryptography: new encryption methods designed to withstand attacks from quantum computers.

The standards for this come from NIST, the US government's standards body. According to the joint statement, they "rely on different math principles" and do not share the weaknesses the AI labs found. So the switch that was planned to guard against quantum computers also guards against these new findings. The companies added that the weaknesses are unrelated to Anthropic's recent research papers on lattice cryptography.

That is why the push is now about speed. [The Guardian reports](https://www.theguardian.com/us-news/2026/dec/05/anthropic-openai-encryption-safeguards) that a coalition of major US tech companies, including OpenAI, Anthropic, Apple, Google, Oracle and Cloudflare, called for faster adoption of these standards. The BBC says eight major tech firms urged other organisations to update their security systems "as soon as possible".

## What are the AI companies changing?

In the statement, the two firms say they are:

- moving their own systems to post-quantum encryption in the first half of 2027, instead of "several years out", with critical systems finishing earlier
- restricting access to their findings
- tightening security around their most capable models
- adding safeguards to their commercial and internal models so they cannot be used to help develop new attacks on widely used cryptography

## Why test AI for this at all?

The BBC notes concerns that increasingly advanced AI models could speed up the discovery of weaknesses in critical systems. The companies argue that this is exactly why they test their models before release: finding a flaw early gives defenders time to fix it.

They point out that "American labs are not the only research labs", so others could make similar discoveries. They also cite the Turing Award-winning cryptographer Shafi Goldwasser, who wrote that slowing legitimate research will not stop adversaries from finding the same things. In cryptography, the statement says, systems earn trust "by surviving repeated attempts to break them".

## What should you do?

Keep your phone, computer, browser and apps updated. Software updates are the usual way new encryption reaches ordinary users, and it is the one step officials have asked the public to take. You do not need to change how you bank or message.

The statements are aimed mainly at organisations. None of them gives a date for when everyday apps and services will switch, or says anything specific about users in Europe. The thing to watch for is banks, messaging apps and browser makers announcing that they have moved to post-quantum encryption.
