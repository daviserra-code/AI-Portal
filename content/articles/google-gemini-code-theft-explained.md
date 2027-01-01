---
title: 'What was stolen in the Google Gemini hack, and does it matter?'
dek: >-
  An attacker copied code from two of Google's newest AI models over Christmas.
  Your Gemini account isn't affected, says Google, but what was taken matters
  for AI security well beyond one company.
pillar: super-intelligence
format: News explainer
author: davide-serra
datePublished: '2027-01-01'
status: approved
approvedBy: davide-serra
madeWith: ai-assisted
metaTitle: What was stolen in the Google Gemini hack?
metaDescription: >-
  An attacker took code from two Gemini AI models via a Google testing system.
  What we know, what model 'weights' are, and why it matters for AI security.
shortAnswer: >-
  Google says an attacker broke into a Gemini testing system on 24 and 25
  December and copied code from two of its newest AI models, Gemini 4 Hydrogen
  and Gemini 4 Carbon. Google says no customer or user data was accessed and its
  products work normally, so Gemini users don't need to do anything. The open
  question is whether the stolen code includes the models' 'weights', the
  learned numbers that make up the model itself, which Google hasn't said.
sources:
  - title: 'The Verge: Google''s Gemini AI code breach is being investigated by the FBI'
    url: >-
      https://www.theverge.com/tech/1063534/google-gemini-hydrogen-carbon-ai-code-theft-fbi
  - title: 'CNBC: Google says attacker stole code of Gemini AI models in cyber breach'
    url: >-
      https://www.cnbc.com/2026/12/29/google-says-attacker-stole-code-of-gemini-ai-models-in-cyber-breach.html
  - title: 'New York Times: Google says attacker stole code from two Gemini AI models'
    url: >-
      https://www.nytimes.com/2026/12/29/technology/google-attacker-stole-code-ai-models.html
image: /illustrations/google-gemini-code-theft-explained.svg
imageAlt: >-
  An open lilac safe with its door swung wide, while a yellow cube covered in
  dots is lifted out and away on a hook dangling from above.
---
Google says an attacker broke into one of its computer systems over Christmas and copied code from two of its newest Gemini AI models, Gemini 4 Hydrogen and Gemini 4 Carbon. The company says no customer or user data was touched and its products are working normally. If you use Gemini, there is nothing you need to do.

The bigger question is what exactly was taken. Google hasn't said, and the answer matters for AI security well beyond one company.

## What happened?

According to [CNBC](https://www.cnbc.com/2026/12/29/google-says-attacker-stole-code-of-gemini-ai-models-in-cyber-breach.html), Alphabet, Google's parent company, disclosed the break-in on Tuesday 29 December in a filing with the US Securities and Exchange Commission (SEC), the regulator that requires listed companies to tell shareholders about serious incidents. Google also described the attack in a blog post, [The Verge reports](https://www.theverge.com/tech/1063534/google-gemini-hydrogen-carbon-ai-code-theft-fbi).

Here is what Google has said so far:

- The intrusion happened on 24 and 25 December.
- The attacker got into "a standalone cloud testing environment hosting Gemini models", a separate system used for testing.
- They got in by exploiting a weakness involving an employee's login credentials.
- They obtained "copies of code" from versions of Gemini 4 Hydrogen and Gemini 4 Carbon.
- Google's security teams then blocked the attacker's access.

Google says it found "no signs of model tampering, insider involvement, or unauthorized access to customer, user, or training data", and no sign that its other models, including unreleased ones, were reached. The Verge, citing the Financial Times, reports that the FBI is investigating and that Google is working with the agency to identify the attacker.

The [New York Times](https://www.nytimes.com/2026/12/29/technology/google-attacker-stole-code-ai-models.html) says this is the first time a major AI developer has confirmed that its proprietary code was stolen by an outsider.

## What are Hydrogen and Carbon?

Both were released in November 2026, according to The Verge. Google pitches Hydrogen as a workhorse [model](/glossary/model) for Search and everyday tasks. Carbon, Google says, has its "strongest cybersecurity capabilities to date".

These are among the most capable systems Google makes, the kind usually called frontier models. Our guide to [what a frontier model is, and who decides the risks](/super-intelligence/what-is-a-frontier-model) explains why these systems get extra scrutiny.

## Is "code" the same as the model itself?

Not necessarily, and this is the gap everyone is trying to fill.

An AI model has two broad parts. One is the software: the instructions that build the model, feed it text and run it on computers. The other is the weights, the huge set of numbers the model learned during [training](/understand/how-ai-models-are-trained). The Verge describes weights as "the numerical parameters that determine how AI models achieve their outputs".

Without the weights, the software is an empty shell. With them, you more or less have the model.

"Code" could mean either. Google didn't answer The Verge's question about exactly what was taken. On X and Reddit, people have speculated that the weights may have been stolen, but nothing Google has said confirms that.

The difference is large. Stolen software could show a rival or an attacker how Google builds and runs its systems. Stolen weights, The Verge notes, would be highly valuable and would create a major security risk far beyond Google in the hands of an attacker. Whoever held them could run the model on their own computers, outside Google's rules and monitoring.

Some companies do publish their weights, in what are called [open-weights models](/glossary/open-weights-model). The difference is that they choose to.

## Why does the Carbon part stand out?

A model that is good at cybersecurity can help defenders find weak spots in software. The same skills can, in principle, help attackers find them too. That is why the unanswered question about weights weighs more for Carbon than it would for an ordinary [chatbot](/glossary/chatbot).

## Is this part of a bigger pattern?

Google says it is. In its blog post, the company said it has "seen a number of attempts to access, distill, or exfiltrate code of AI models from Google and other AI companies".

Two of those words need translating. To exfiltrate is to copy data out of a system and carry it away. To distill, in AI, usually means training a new model to imitate an existing one by studying its answers, a cheaper route to similar abilities.

CNBC places the attack in a growing stream of AI-related cybersecurity incidents hitting Google, OpenAI and Anthropic as they race to build the most powerful models. Investors noticed: Alphabet's shares fell 1.6% on Tuesday, CNBC reports, while shares in the cybersecurity firms CrowdStrike and Palo Alto Networks rose around 1.5%.

## What should you watch for?

- Whether Google says plainly if model weights were taken.
- Whether investigators identify who was behind the attack.
- Whether other AI companies disclose similar break-ins, given Google's warning that attempts are aimed at the whole industry.
