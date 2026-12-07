---
title: AI labs found flaws in internet encryption. Should you worry?
dek: >-
  OpenAI and Anthropic say their unreleased AI models helped turn up weaknesses
  in the maths that keeps online data private. Nobody is saying your bank or
  messages are at risk today, but it has pushed a big security upgrade forward.
pillar: super-intelligence
format: News explainer
author: davide-serra
datePublished: '2026-12-07'
status: draft
madeWith: ai-assisted
metaTitle: 'OpenAI and Anthropic find encryption flaws: what it means'
metaDescription: >-
  OpenAI and Anthropic found weaknesses in internet encryption while testing AI
  models. What that means for you, and why post-quantum encryption matters.
shortAnswer: >-
  OpenAI and Anthropic say researchers testing their unreleased AI models found
  weaknesses in some of the encryption that protects the internet, which led the
  US National Security Agency to warn organisations to upgrade. The companies
  and the NSA say there is no immediate threat to the public. For ordinary
  users, the main advice so far is to keep phones and computers up to date while
  companies switch to newer, 'post-quantum' encryption.
sources:
  - title: >-
      OpenAI: Joint statement from OpenAI and Anthropic on recent advances in
      cryptography
    url: 'https://openai.com/index/joint-statement-recent-advances-cryptography'
  - title: >-
      BBC: OpenAI and Anthropic say their discovery prompted US encryption
      warning
    url: >-
      https://www.bbc.co.uk/news/articles/ckreg03197ygo?at_medium=RSS&at_campaign=rss
  - title: >-
      The Guardian: Anthropic and OpenAI say they are speeding up implementation
      of AI safeguards
    url: >-
      https://www.theguardian.com/us-news/2026/dec/05/anthropic-openai-encryption-safeguards
  - title: >-
      The Verge: OpenAI and Anthropic found 'weaknesses' in internet
      cryptography
    url: >-
      https://www.theverge.com/ai-artificial-intelligence/1050928/openai-anthropic-weaknesses-internet-cryptography
image: /illustrations/openai-anthropic-encryption-flaws.svg
imageAlt: >-
  A large lilac padlock with a crack running down its side, a magnifying glass
  enlarging the crack, and a yellow arrow pointing upward beside it.
---
OpenAI and Anthropic, two of the largest AI companies, say their researchers found weaknesses in some of the encryption that protects the internet while testing AI [models](/glossary/model) that have not yet been released. A model is the trained system behind a chatbot or other AI tool. In a [joint statement](https://openai.com/index/joint-statement-recent-advances-cryptography) on 5 December, the companies said the weaknesses "aren't an immediate threat to the public".

The same findings prompted a warning from the US National Security Agency (NSA) earlier that week. For now, nobody is asking ordinary users to do anything beyond keeping their devices updated.

## What did the companies actually find?

Encryption, or cryptography, is the maths that scrambles information so only the intended person can read it. It sits behind the padlock in your web browser, online banking and private messaging apps.

According to the statement, the weaknesses "are in the underlying mathematics and have always existed". In other words, nobody broke anything new into the system. The flaws were already there and have now been spotted.

The companies have not said which encryption methods are affected, how easy the weaknesses would be to exploit, or exactly what role the AI models played. They say they are deliberately keeping their methods and "exact discovery timelines" private.

They also say the findings have nothing to do with Anthropic's recent research papers on lattice cryptography, and that they do not affect the newer post-quantum standards set by NIST, the US standards agency.

## Why did the US government get involved?

The companies say they reported the weaknesses to the US government promptly and have worked with it on "what to disclose and when".

On Wednesday 2 December, the NSA warned that recent discoveries could pose "a significant threat" to online security, the [BBC reports](https://www.bbc.co.uk/news/articles/ckreg03197ygo?at_medium=RSS&at_campaign=rss), while stressing there was no "immediate and widespread threat". According to [The Verge](https://www.theverge.com/ai-artificial-intelligence/1050928/openai-anthropic-weaknesses-internet-cryptography), OpenAI and Anthropic have now confirmed they are the "frontier SI companies" that announcement referred to. [SI](/glossary/super-intelligence-si) is the term the US government now uses for advanced AI; our explainer on [SI, AI and AGI](/super-intelligence/si-ai-or-agi) covers what it means.

The BBC reports that eight major tech firms urged other organisations to update their security "as soon as possible". [The Guardian](https://www.theguardian.com/us-news/2026/dec/05/anthropic-openai-encryption-safeguards) says a coalition of US technology companies, including OpenAI, Anthropic, Apple, Google, Oracle and Cloudflare, called for faster adoption of stronger encryption.

## What is post-quantum cryptography, and why does it matter now?

As the BBC explains, it has been known for some time that future quantum computers could be powerful enough to break the encryption that keeps things like bank transfers and WhatsApp conversations private. Post-quantum cryptography is a set of newer encryption methods designed to withstand those machines. The NSA has been advising organisations to switch for several years.

The AI findings add a second reason to hurry. OpenAI and Anthropic say the new standards "rely on different math principles" and do not share the weaknesses they found. So the same upgrade protects against both problems.

The timing matters even without an immediate threat. The Verge reports the NSA pointed out that some bad actors are likely already collecting encrypted information that could be decrypted later. Data that is unreadable today could become readable years from now if the old encryption falls.

The companies say they are moving their own systems to post-quantum encryption "from several years out to the first half of 2027", with critical systems finishing earlier.

## Why not just keep the discovery quiet?

The companies argue that testing what their models can do before release gives defenders time to act. "AI is advancing quickly, and American labs are not the only research labs," the statement says. It cites the Turing Award-winning cryptographer Shafi Goldwasser, who wrote that slowing legitimate research will not stop adversaries from making similar discoveries.

This touches a wider worry in [AI safety](/super-intelligence/what-is-ai-safety): that more capable models could speed up the discovery of weaknesses in important systems, for attackers as well as defenders.

## What safeguards are the AI companies adding?

According to the statement, the two companies are:

- restricting access to the findings
- tightening security around their most capable models
- not publishing their methods or exact timelines
- increasing safeguards on their commercial and internal models so they cannot be used to help develop new attacks on widely used encryption

They have not described what those model safeguards involve. In general, AI companies do this by training models to refuse certain requests and by monitoring how their tools are used. For background on how labs decide which models need extra caution, see our guide to [frontier models](/super-intelligence/what-is-a-frontier-model).

## What should you do?

Very little, for now. In the UK, Downing Street said the country has "some of the strongest defences in the world" and that there is "no imminent risk", while urging people to keep their devices "up to date", the BBC reports. Prime Minister Andy Burnham said people should be "concerned" about the speed of AI development, but not "alarmed".

Most of the switch to new encryption happens out of sight, done by the companies that run websites, apps and banks. For most people it arrives through ordinary software updates.

Things to watch: whether the companies or the US government say which encryption is affected, when the services you rely on announce their own move to post-quantum encryption, and whether European security agencies issue guidance. None of the sources say anything about Europe yet.
