---
title: "Why does AI give a different answer when you ask twice?"
dek: "Ask a chatbot the same question twice and the reply can change, sometimes in small ways and sometimes in the facts. Knowing why tells you when to welcome the variety and when to be wary of it."
pillar: understand
format: Explainer
author: davide-serra
datePublished: "2026-12-30"
status: approved
approvedBy: davide-serra
madeWith: ai-assisted
image: /illustrations/why-ai-answers-change.svg
imageAlt: "Two green speech bubbles side by side above a pair of dice, one bubble holding three lines of writing and the other two lines and a yellow dot."
metaTitle: "Why AI gives a different answer every time you ask"
metaDescription: "Sampling, temperature, server load, model updates, memory, web search and your wording all change a chatbot's reply. What that means and how to use it."
shortAnswer: "AI chatbots write each reply by picking likely next words with a little built-in chance, so the same question can lead to a different answer. Even with that chance switched off, tiny technical effects on busy servers, model updates, memory, fresh web search results and small changes in your wording can all shift the reply. Variety is useful for ideas and drafts, but for facts, treat two answers that disagree as a sign to check a reliable source."
sources:
  - title: "OpenAI Help Center: Why am I getting different completions on Playground vs. the API?"
    url: "https://help.openai.com/en/articles/6643200-why-am-i-getting-different-completions-on-playground-vs-the-api"
  - title: "Google Cloud (Gemini platform docs): Content generation parameters"
    url: "https://docs.cloud.google.com/gemini/platform/models/capabilities/content-generation-parameters"
  - title: "Anthropic (Claude Platform Docs): Models overview"
    url: "https://platform.claude.com/docs/en/about-claude/models/overview"
  - title: "Anthropic (Claude Platform Docs): API version 2026-10-21 migration guide"
    url: "https://platform.claude.com/docs/en/api/migration-2026-10-21"
  - title: "Thinking Machines Lab: Defeating Nondeterminism in LLM Inference (Horace He, 10 September 2025)"
    url: "https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/"
  - title: "Anthropic (Claude Platform Docs): Model IDs and versioning"
    url: "https://platform.claude.com/docs/en/about-claude/models/model-ids-and-versions"
  - title: "Claude Help Center: Use Claude's chat search and memory to build on previous context"
    url: "https://support.claude.com/en/articles/11817273-using-claude-s-chat-search-and-memory-to-build-on-previous-context"
  - title: "Anthropic (Claude Platform Docs): Web search tool"
    url: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool"
  - title: "Sclar, Choi, Tsvetkov and Suhr (arXiv, 2023): Quantifying Language Models' Sensitivity to Spurious Features in Prompt Design"
    url: "https://arxiv.org/abs/2310.11324"
---

A [chatbot](/glossary/chatbot) does not store one fixed answer to your question and hand it back. It writes a fresh reply every time, and a little chance is built into how it writes. That is the main reason the same question can get two different answers, but it is not the only one.

Some of the causes are deliberate, some are accidental, and some come from you. They matter in different ways, so it is worth taking them one at a time.

## Where does the randomness come from?

A chatbot runs on a [large language model](/glossary/large-language-model), a program trained to predict which small chunk of text, called a [token](/glossary/token), should come next. We explain that process in more detail in [how does an AI chatbot actually work?](/understand/how-chatbots-work)

The key detail is that the model does not produce a single "right" next token. It produces a list of possible next tokens, each with a score for how likely it is. After "The weather today is", the word "sunny" might score high, "cold" a bit lower, and "purple" very low.

The software then picks one. It does not always take the top choice. Usually it draws from the likely options, a bit like drawing from a bag where the likely words have more tickets in it. This step is called sampling. It keeps the writing natural and stops every reply from sounding identical.

Small early picks snowball. If one attempt opens with "Yes, but" and another with "It depends", every word after that is predicted from a different starting point, and the two answers can drift far apart.

## What is "temperature"?

Temperature is the setting that controls how adventurous that draw is. Low temperature makes the model stick closely to the most likely tokens. High temperature gives less likely tokens a better chance, which reads as more varied or more creative.

Google's documentation for its Gemini models says that "temperature controls the degree of randomness in token selection" and that a temperature of 0 means "the highest probability tokens are always selected." OpenAI's help centre tells developers that if temperature "is set above 0, the model will likely produce different results each time", and calls that expected behaviour.

If you use a chatbot app on your phone or in a browser, you never see this dial. The company sets it for you.

The dial is also becoming less visible to developers. Anthropic's current documentation tells developers to leave out temperature and two related settings and "use prompting to guide Claude instead", and says that from API version 2026-10-21, sending them returns an error. Google's page says temperature and the related settings are not supported, and are ignored, for Gemini 3.6 Flash and later models. In both cases the company, not the user, now decides how much variety the model has.

## If you turn the randomness off, do you get the same answer every time?

Not quite. Google's own documentation says that at temperature 0, responses are "mostly deterministic, but a small amount of variation is still possible."

A detailed explanation came in September 2025 from Thinking Machines Lab, an AI research company. In a post by Horace He, the team asked an open model, Qwen3-235B, to "Tell me about Richard Feynman" 1,000 times at temperature 0. They got 80 different completions. All of them matched for the first 102 tokens. At token 103, after "Feynman was born on May 11, 1918, in", 992 runs continued with "Queens, New York" and 8 with "New York City."

The cause they describe is surprisingly mundane. Computers round numbers slightly when they add them, so adding the same numbers in a different order can give a very slightly different total. Big AI services process many people's requests together in batches, and the size of the batch depends on how busy the servers are at that moment. The post argues that the batch size changes the order of the sums, which changes those tiny roundings, which can occasionally tip the model from one word to another. In the post's words, the main reason is that the load on the server "nondeterministically varies."

The researchers showed this can be fixed with specially written code: with it, all 1,000 runs came out identical. But they report it was slower in their tests, and it is a choice each AI provider makes for itself. The practical lesson for everyone else is simple: even a chatbot set to be as predictable as possible can give a slightly different answer depending on how busy it is.

## What else changes between one question and the next?

Randomness explains why two answers to the same request differ. But often, the request is not really the same. Several things around your question shift without you noticing.

**The model itself gets updated.** Companies regularly release new versions, often under the same app name. Developers can usually pin a fixed version: Anthropic says each Claude model ID "identifies a pinned version" that stays constant. But it also says that for older models, short aliases point to "the most recent" snapshot, so the model behind a name can change. In a consumer app, the version you get is the company's choice, and an answer you got last month may come from a different model than the one you get today.

**Memory adds things you did not type.** Many chatbots now remember details from earlier conversations. Anthropic's help centre says Claude's memory is on by default for its individual plans, and that Claude "can automatically find the saved memory that's relevant and use it in its reply." So your question arrives with extra notes attached, and those notes change over time. A friend asking the same question on their own account may get a different reply for that reason alone. For more on how this works, see [what is a context window, and why do chatbots forget things?](/understand/context-windows-and-memory)

**Web search brings in new pages.** When a chatbot looks something up, its answer is built from whatever the search returns at that moment. Anthropic's documentation says Claude searches when a request depends on information that is "current, changing, or outside its training data", such as news, prices and scores. Search results shift from hour to hour, so an answer built on them shifts too. Our guide to [how AI search works](/understand/how-ai-search-works) explains what happens in that step.

**Your wording matters more than you might think.** To a person, "What's the capital of Australia?" and "Australia's capital?" are the same question. To a model, they are different strings of tokens, and they can lead to different predictions. A 2023 study by researchers including Melanie Sclar and Yejin Choi tested how much small changes to the layout of a [prompt](/glossary/prompt), with the meaning left the same, affected models' scores on set tasks. They reported differences of "up to 76 accuracy points" for one open model, LLaMA-2-13B. Newer models may be less sensitive, but the point stands: small changes in how you ask can change what you get.

## Why does this matter?

It depends on what you are asking for.

For creative work, variety is the point. If you want names for a cat, a birthday poem or five ways to open a speech, asking again is a free way to get more options.

For facts, it is different. A fact should not depend on a roll of the dice. If you ask the same factual question twice and the key fact differs, at least one answer is wrong, and the chatbot cannot tell you which. Disagreement between answers is one of the clearest signs that the model is unsure, even when each reply sounds confident. We look at why chatbots invent things in [why does AI make things up, and how do you catch it?](/understand/why-ai-makes-things-up)

The reverse is not true, though. Getting the same answer twice does not prove it is right. A model can repeat the same mistake reliably.

## What can I do about it?

A few habits help.

- **Ask twice when it matters.** For a fact you plan to rely on, regenerate the answer or ask again in a new chat. If the key detail changes, stop and check it elsewhere.
- **Rephrase the question.** Asking in a different way is a quick test. A solid answer usually survives rewording; a shaky one often does not.
- **Check the sources.** If the chatbot cites web pages, open them and see whether they actually say what the answer claims.
- **Start fresh for a clean comparison.** Memory and earlier messages in a chat shape the reply. A new chat, or a temporary or incognito chat where available, removes some of that.
- **Be specific.** The more precisely you say what you want, the less room the model has to wander. Our guide to [getting better answers from a chatbot](/use/how-to-write-a-good-prompt) has examples.
- **Use the variety on purpose.** For brainstorming, ask for several options at once, or regenerate a few times and pick what you like.

None of this makes a chatbot a reference book. It makes it easier to notice when you are getting a guess.
