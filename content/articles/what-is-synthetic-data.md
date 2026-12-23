---
title: "What is synthetic data, and why are AIs trained on AI-made text?"
dek: "AI companies are running short of fresh human writing, so they increasingly train new models on text and images made by other AIs. Here is how that works, why it helps, and what can go wrong."
pillar: understand
format: Explainer
author: davide-serra
datePublished: "2026-12-23"
status: approved
approvedBy: davide-serra
madeWith: ai-assisted
image: /illustrations/what-is-synthetic-data.svg
imageAlt: "A green photocopier printing a stack of white pages, with one yellow page on top."
metaTitle: "What is synthetic data? Why AI learns from AI-made text"
metaDescription: "Synthetic data is made by computers instead of collected from people. Why AI labs use it, how it works, the risk of model collapse and what it means for you."
shortAnswer: "Synthetic data is information made by a computer program, often another AI, instead of collected from real people or the real world. AI companies use it to train new models because good human-written text is running short, because it can be shaped to teach specific skills such as maths, and because it can stand in for private records. Used carelessly it can make models worse, a problem researchers call model collapse, so labs mix it with real data and check it."
sources:
  - title: "UK Information Commissioner's Office: Synthetic data (privacy-enhancing technologies guidance)"
    url: "https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/data-sharing/privacy-enhancing-technologies/what-pets-are-there/synthetic-data"
  - title: "Epoch AI: Will we run out of data? Limits of LLM scaling based on human-generated data (June 2024)"
    url: "https://epoch.ai/blog/will-we-run-out-of-data-limits-of-llm-scaling-based-on-human-generated-data"
  - title: "Microsoft Research (arXiv): Phi-4 Technical Report (December 2024)"
    url: "https://arxiv.org/html/2412.08905v1"
  - title: "Shumailov et al., Nature (via University of Oxford OATML): AI models collapse when trained on recursively generated data (2024)"
    url: "https://oatml.cs.ox.ac.uk//publications/202407_Shumailov_ModelCollapse.html"
  - title: "Gerstgrasser et al. (arXiv): Is model collapse inevitable? Breaking the curse of recursion by accumulating real and synthetic data (2024)"
    url: "https://arxiv.org/abs/2404.01413"
  - title: "Waymo: Simulation City, simulating our way to fully autonomous driving (July 2021)"
    url: "https://waymo.com/blog/2021/07/simulation-city/"
  - title: "Axios: AI hasn't overtaken human writers online (Graphite study, 15 May 2026)"
    url: "https://axios.com/2026/05/15/human-vs-ai-written-articles"
---

Synthetic data is data that a computer made up rather than collected. Instead of gathering real emails, real photos or real hospital records, a program generates new examples that look and behave like the real thing. Increasingly, the program doing the generating is itself an AI, which means today's chatbots are partly teaching tomorrow's.

That sounds circular, and in some ways it is. But it has become one of the main ways AI companies build new models, so it is worth understanding what it is, why they do it and where it can go wrong.

## What counts as synthetic data?

Almost anything a computer can produce. A large AI model can write millions of practice maths problems with worked answers. A driving simulator can stage a near-miss at a junction. A statistical program can produce a fake table of patients that has the same patterns as a real hospital's records, but no real patients in it.

The UK's data protection regulator, the ICO, [describes synthetic data](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/data-sharing/privacy-enhancing-technologies/what-pets-are-there/synthetic-data) as "artificial" data that copies the patterns and statistical properties of real data, using a model trained on that real data. It can be partly synthetic, where only some details are swapped for made-up ones, or fully synthetic.

The common thread is that synthetic data starts from something real. A model has to learn from genuine examples before it can produce convincing fake ones.

## Why would anyone train AI on made-up data?

There are three main reasons.

**Good human text is running short.** A [large language model](/glossary/large-language-model) learns by reading enormous amounts of writing, its [training data](/glossary/training-data). The research group Epoch AI [estimated in 2024](https://epoch.ai/blog/will-we-run-out-of-data-limits-of-llm-scaling-based-on-human-generated-data) that the stock of usable public human-written text is about 300 trillion tokens (a token is roughly a word or part of one), and that AI developers could use all of it at some point between 2026 and 2032 if trends continued. Synthetic data is one way to keep feeding bigger models.

**It can be made to order.** Real writing on the internet is messy. Only a small share of it walks through a problem step by step. With synthetic data, a company can generate exactly the kind of examples it wants a model to learn from. Microsoft's [Phi-4 report](https://arxiv.org/html/2412.08905v1), published in December 2024, is an open example. Microsoft says synthetic data made up the bulk of the model's training. It used larger AI models to turn textbooks, code and web pages into exercises and discussions, had the AI revise its own answers against checklists, and checked generated code by actually running it. Microsoft reports that the resulting small model beat its "teacher", GPT-4o, on some science and maths tests.

**It can protect privacy, or cover rare events.** A hospital or bank may not be allowed to share real records with researchers, but it may be able to share synthetic records with the same patterns. Self-driving car companies use simulation in a similar way. Waymo [says its simulator](https://waymo.com/blog/2021/07/simulation-city/) lets it stage dangerous situations its cars rarely meet on real roads, such as a distracted driver who fails to brake, so the software can practise them safely. Our page on [AI in cars](/live-with-it/ai-in-cars) covers what that technology can do today.

## Does it work?

For some skills, clearly yes. Maths and programming suit synthetic data well, because a computer can check whether an answer is right: the sum adds up or it doesn't, the code runs or it doesn't. Epoch AI's researchers noted in 2024 that synthetic data had reliably improved AI mainly in narrow areas like these.

It is harder for open-ended writing, opinions, or knowledge about the real world. A model cannot generate facts it never learned, and if the AI writing the data gets something wrong, the student model learns the mistake too. Errors and [bias](/glossary/bias) in the original data are copied into the synthetic version, the ICO warns.

## What is "model collapse"?

This is the best-known risk. In a 2024 paper in Nature, researchers led by Ilia Shumailov [showed](https://oatml.cs.ox.ac.uk//publications/202407_Shumailov_ModelCollapse.html) what happens when each new generation of a model is trained mostly on the output of the previous one. Over several rounds, the models forgot the unusual parts of the original data. Rare words, uncommon facts and minority viewpoints, the "tails", faded away, and the output drifted into bland, repetitive text. The authors called this "model collapse" and said the damage could not be undone.

Think of photocopying a photocopy. Each copy looks almost the same as the last, but the fine detail goes first, and after enough rounds the picture turns to mush.

Later work suggests collapse is avoidable. A 2024 study by Matthias Gerstgrasser and colleagues [found](https://arxiv.org/abs/2404.01413) that when synthetic data is added on top of the original real data, rather than replacing it, models did not collapse. That is roughly what careful AI companies do: they mix synthetic data with real human writing, filter it and test the results.

## Isn't the internet already full of AI text?

Partly. The marketing agency Graphite sampled tens of thousands of new English-language web articles and found that, by late 2025, around half were mainly written by AI, [Axios reported](https://axios.com/2026/05/15/human-vs-ai-written-articles). The share rose fast after ChatGPT launched, then levelled off. Axios points out that the line between human and AI writing is blurry, since many people now use AI to draft or edit.

This matters for training. Any company that scrapes the web for new data now collects a lot of AI-written text whether it wants to or not, which is one reason the Nature authors expect real human data to become more valuable over time.

## What does it mean for you?

Mostly, it happens out of sight. But a few things are worth knowing.

- **Your writing and photos have value.** As fresh human data gets scarcer, companies want more of it, including conversations with chatbots. Check your chatbot's settings to see whether your chats are used for training. Our guide to [your data and AI chatbots](/live-with-it/your-data-and-ai-chatbots) explains how.
- **"Synthetic" does not automatically mean private.** The ICO says synthetic data can still count as personal data if real people can be worked out from it, and some generation methods are open to attacks that do exactly that.
- **Mistakes can echo.** If AI-made text repeats an error and later models learn from it, the error can spread. That is one more reason to check important facts against a primary source, as we explain in [why AI makes things up](/understand/why-ai-makes-things-up).

If you want the bigger picture of how a model goes from raw data to a chatbot you can talk to, read [how an AI model is trained](/understand/how-ai-models-are-trained).
