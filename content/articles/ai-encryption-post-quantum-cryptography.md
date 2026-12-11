---
title: 'Can AI break encryption, and do you need to do anything?'
dek: >-
  US security officials and eight big tech firms say recent AI discoveries
  threaten some of the encryption that protects data online. Organisations are
  being told to upgrade fast. For most people, the official advice is to stay
  calm.
pillar: live-with-it
format: Explainer
author: davide-serra
datePublished: '2026-12-04'
status: approved
approvedBy: davide-serra
madeWith: ai-assisted
metaTitle: Can AI break encryption? What it means for you
metaDescription: >-
  US officials and tech firms warn AI discoveries threaten some encryption. What
  post-quantum cryptography is, and whether ordinary people need to act.
shortAnswer: >-
  The US National Security Agency says recent discoveries by leading AI
  companies threaten some of the encryption that keeps online data private, and
  Amazon, Apple, Google, Microsoft, OpenAI and others are urging organisations
  to switch quickly to newer 'post-quantum' encryption. US agencies say there is
  no immediate, widespread threat, and the UK's cyber security centre says most
  individuals can rely on their tech suppliers to handle the upgrade and should
  not worry about their bank accounts.
sources:
  - title: >-
      The Guardian: 'No longer a drill': OpenAI, Anthropic and Microsoft call
      for urgent switch to advanced encryption
    url: >-
      https://www.theguardian.com/technology/2026/dec/03/microsoft-google-apple-anthropic-open-ai-joint-statement-urge-to-switch-to-advanced-encryption
  - title: >-
      The Verge: Anthropic, OpenAI, and others push for urgent upgrade to
      advanced encryption
    url: >-
      https://www.theverge.com/ai-artificial-intelligence/1049263/cisa-anthropic-openai-cryptographic-security-statement
image: /illustrations/ai-encryption-post-quantum-cryptography.svg
imageAlt: >-
  A large pink padlock with a zigzag crack running down its body, while a
  mechanical arm reaching in from the right holds a yellow key up to it.
---
The US National Security Agency (NSA) has warned that unspecified discoveries by leading AI companies pose "a significant threat to cryptographic systems protecting sensitive information". Within hours, eight large tech companies told organisations to upgrade their encryption as soon as possible.

For ordinary people, the message from officials is calmer than the headlines. Most of the work falls on companies and governments, and much of it will reach you through software you already use.

## What actually happened?

According to [the Guardian](https://www.theguardian.com/technology/2026/dec/03/microsoft-google-apple-anthropic-open-ai-joint-statement-urge-to-switch-to-advanced-encryption), the NSA said on Wednesday that "frontier SI [superintelligence] companies have engaged with the US government to responsibly disclose recent discoveries that impact the security of some cryptographic systems currently in use". SI is the term the US government now uses for the most advanced AI; we explain it in [SI, AI or AGI?](/super-intelligence/si-ai-or-agi) and in our [glossary](/glossary/super-intelligence-si).

Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI and Oracle then issued a joint statement, published in full by [The Verge](https://www.theverge.com/ai-artificial-intelligence/1049263/cisa-anthropic-openai-cryptographic-security-statement). They said they "strongly support" the US government's guidance to move to the post-quantum encryption standards set by NIST, the US standards body, and "to accelerate the migration as soon as possible".

A second statement, from the NSA, the Cybersecurity and Infrastructure Security Agency (CISA) and the White House's Office of the National Cyber Director, added an important qualifier. It said recent AI advances "do not present an immediate and widespread threat" to current cryptography, but that systems still need to be upgraded quickly.

Nobody has said publicly what the discoveries are. Matthew Prince, chief executive of Cloudflare, wrote on X: "Yes, we were briefed on something. Yes, it's a big deal. No, we can't give you all the details yet."

## What is encryption, and what is post-quantum cryptography?

Encryption scrambles information so only the intended recipient can read it. It is what lets your browser confirm you are really on your bank's website, and it stops hackers or spies reading data as it travels across the internet. It rests on mathematical puzzles that ordinary computers would take impossibly long to solve.

For years, experts have worried that quantum computers, a very different kind of machine that does not yet exist in a useful form, could one day solve those puzzles. Post-quantum cryptography is the answer: a newer set of encryption methods built to resist that kind of attack.

## Why is AI suddenly part of this?

The statements imply that AI systems may make progress on breaking encryption that people assumed only quantum computers could achieve. Rafe Pilling of the security firm Sophos told the Guardian it suggests AI research "may make it feasible to attack algorithms through classical, or non-quantum, computing methods". (An [algorithm](/glossary/algorithm) is simply a set of step-by-step rules, here the rules for scrambling and unscrambling data.)

The US agencies point to the mathematical problem-solving that frontier AI [models](/glossary/model) have shown, The Verge reports. That is why Prince suggested post-quantum standards might "more appropriately" be called "post-AI". For background on these top-end systems, see [what is a frontier model?](/super-intelligence/what-is-a-frontier-model)

The Verge also reports that rumours had circulated that Anthropic's AI had cracked a critical encryption standard. Anthropic later said its internal models had flagged security gaps rather than breaking anything outright. The agencies did not say whether their warning relates to those findings.

## Is my data at risk right now?

Officials say not immediately. Ollie Whitehouse, chief technology officer at the UK's National Cyber Security Centre (NCSC), told the Guardian that 70% of UK internet traffic is already protected with the newer methods and that "people should not worry about their bank account security". Our guide to [AI and your bank](/live-with-it/ai-and-your-bank) covers how banks use AI more broadly.

There is one longer-term worry. The NSA says adversaries "are already collecting encrypted information to decrypt once the capabilities become available". Jon Crowcroft, a Cambridge professor, put it plainly: for most people, spies reading their 2026 data in 2030 "might not be too much of a worry, but for some this could be bad". That is why the switch is urgent for anyone holding secrets that must stay secret for years.

The news did rattle one market. The Guardian reports bitcoin, which is built on cryptography, fell nearly 14% at one stage, its biggest daily fall in four years.

## So what should you do?

For most people, very little beyond good habits. Whitehouse said individuals and small businesses using off-the-shelf technology can rely on their suppliers to manage the upgrades.

In practice, those upgrades arrive the way most security fixes do:

- through updates to your phone, computer and browser
- through changes your bank, email provider and other online services make on their side
- through the websites you visit adopting newer standards

So the most useful thing you can do is what security experts always advise: accept software updates rather than putting them off, and replace devices that no longer receive them.

## Why are organisations being told to hurry?

Because the job is enormous. Whitehouse compared it to the Y2K effort at the turn of the millennium: "Imagine having to touch … every piece of software that communicates over the internet in some guise or other." Large organisations with custom-built systems, such as national infrastructure providers, face what he called a "much more invasive" overhaul.

The deadlines have not moved. The Guardian reports the NCSC and NSA kept their end-of-2030 targets, and NCSC chief executive Richard Horne said the highest-priority work should be finished by 1 January 2031. Ciaran Martin, a former NCSC head, read the warnings as authorities being "dissatisfied with the pace of progress" and pushing organisations to take existing plans seriously.

The warning lands after an AI-enabled cyber-attack partially crippled the UK welfare system, which we cover in [our piece on the benefits hack](/live-with-it/dwp-hack-ai-benefits-claimants). UK prime minister Andy Burnham told organisations that cybersecurity "is a today issue, it's a now issue".

The sources do not say how European regulators or companies are responding, or what the discoveries will mean for services used mainly in Europe.
