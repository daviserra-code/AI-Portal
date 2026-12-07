---
title: "What is a small language model, and why run AI on your own device?"
dek: "Not all AI needs a giant data centre. Small models now run on ordinary phones and laptops, offline and for free. Here is what they are, what they can and can't do, and how to try one."
pillar: understand
format: Explainer
author: davide-serra
datePublished: "2026-11-29"
status: approved
approvedBy: davide-serra
madeWith: ai-assisted
image: /illustrations/what-is-a-small-language-model.svg
imageAlt: "A green phone showing a yellow and a blue speech bubble, with a broken line running from it to a small cloud in the distance."
metaTitle: "What is a small language model? AI on your own device"
metaDescription: "What makes an AI model small, which ones run on phones and laptops in 2026, the gains in privacy, cost and offline use, the limits, and how to try one."
shortAnswer: "A small language model is an AI text model compact enough to run on a phone or laptop instead of in a company's data centre: a few billion parameters rather than hundreds of billions. Running AI on your own device keeps what you type on the device, works offline and costs nothing per question. The trade-off is that small models know fewer facts and handle hard tasks less well than the big chatbots, so they suit everyday writing and summarising better than research."
sources:
  - title: "IBM: What are small language models?"
    url: "https://www.ibm.com/topics/small-language-models"
  - title: "Apple Machine Learning Research: Updates to Apple's on-device and server foundation language models"
    url: "https://machinelearning.apple.com/research/apple-foundation-models-2025-updates"
  - title: "Android Developers Blog: On-device GenAI APIs as part of ML Kit help you easily build with Gemini Nano"
    url: "https://android-developers.googleblog.com/2025/05/on-device-gen-ai-apis-ml-kit-gemini-nano.html"
  - title: "Hugging Face: Gemma 4 E2B model card"
    url: "https://huggingface.co/google/gemma-4-E2B-it"
  - title: "Android Authority: Google's AI Edge Gallery brings Gemma 4 to Android and iPhone"
    url: "https://www.androidauthority.com/gemma-4-ai-edge-gallery-3656199/"
  - title: "VentureBeat: Alibaba's small open-source Qwen3.5-9B beats OpenAI's gpt-oss-120B and can run on laptops"
    url: "https://venturebeat.com/technology/alibabas-small-open-source-qwen3-5-9b-beats-openais-gpt-oss-120b-and-can-run"
  - title: "Microsoft Azure Blog: Empowering innovation, the next generation of the Phi family"
    url: "https://azure.microsoft.com/en-us/blog/empowering-innovation-the-next-generation-of-the-phi-family/"
  - title: "Microsoft Research (arXiv): Phi-3 Technical Report, a highly capable language model locally on your phone"
    url: "https://arxiv.org/pdf/2404.14219"
  - title: "LM Studio: System requirements"
    url: "https://lmstudio.ai/docs/app/system-requirements"
  - title: "Ollama: README and model library notes"
    url: "https://pkg.go.dev/github.com/ollama/ollama@v0.6.8"
---

Most of the AI people use lives far away. When you type into ChatGPT, Gemini or Claude, your words travel to a data centre, a [large language model](/glossary/large-language-model) works out a reply on rows of expensive chips, and the answer travels back. A small language model skips the trip. It is compact enough to run on the phone in your pocket or the laptop on your desk.

That shift is quieter than the race to build ever bigger AI, but it changes three things ordinary people care about: who sees what you type, whether the AI works without a signal, and what it costs.

## What makes a language model "small"?

A [model](/glossary/model) is, at heart, a very large file of numbers called parameters (or weights). They are what the model learned in training, and roughly speaking, more parameters means more knowledge and more skill, but also more memory and computing power to run it. Our explainer on [how chatbots work](/understand/how-chatbots-work) covers the basics.

There is no official cut-off. [IBM's explainer](https://www.ibm.com/topics/small-language-models) says small language model parameters "range from a few million to a few billion", compared with large models that have hundreds of billions or more. In practice, in 2026 "small" usually means somewhere between under one billion and about ten billion parameters: small enough to fit in the memory of a phone or an ordinary computer.

Two tricks make them fit.

- **Better training, not just less of it.** Makers train small models on carefully chosen, high-quality data, so a compact model punches above its size.
- **Squeezing the numbers.** Each parameter is normally stored with a lot of precision. Rounding them to fewer bits, a step called quantisation, shrinks the file a lot for a modest loss in quality. Microsoft's [Phi-3 report](https://arxiv.org/pdf/2404.14219) says its 3.8-billion-parameter phi-3-mini, squeezed to 4 bits per number, "only occupies ≈ 1.8GB of memory". Apple [says](https://machinelearning.apple.com/research/apple-foundation-models-2025-updates) it compresses its on-device model to just 2 bits per weight.

A useful rule of thumb follows from that arithmetic: at 4 bits, a model needs about half a gigabyte of memory per billion parameters, plus some room to work.

## Which small models can you find in 2026?

Some are built into devices you already own. Others are free downloads.

**Built into phones and computers.**

- **Apple.** Apple Intelligence runs on what Apple calls "a compact, approximately 3-billion-parameter model" on Apple devices. Since 2025, Apple's Foundation Models framework lets app makers use that model, with inference "free of cost", the company says. Apple is frank about what it is for: the model "is not designed to be a chatbot for general world knowledge."
- **Google.** On many Android phones, a small model called Gemini Nano does on-device jobs. Google's [developer blog](https://android-developers.googleblog.com/2025/05/on-device-gen-ai-apis-ml-kit-gemini-nano.html) lists summarising articles and conversations, proofreading short text, rewriting in different styles and describing images. It runs on phones with recent Google Tensor, Qualcomm Snapdragon and MediaTek Dimensity chips.

For what each phone does on the device and what it sends to the cloud, see our guide to [the AI built into your phone](/use/ai-on-your-phone).

**Free to download.** These are [open-weights models](/glossary/open-weights-model): the maker publishes the model file so anyone can run it. Our explainer on [open-source AI](/understand/open-source-ai) covers what "open" does and doesn't mean.

- **Google Gemma 4.** The smallest versions, called E2B and E4B, are "specifically designed for efficient local execution on laptops and mobile devices", according to the [model card](https://huggingface.co/google/gemma-4-E2B-it). E2B counts as about 2.3 billion "effective" parameters (5.1 billion including some lookup tables that are cheap to use), accepts text, images and short audio clips, and comes under the permissive Apache 2.0 licence.
- **Alibaba Qwen3.5 small models.** Released on 2 March 2026 in four sizes, 0.8, 2, 4 and 9 billion parameters, also under Apache 2.0, [VentureBeat reported](https://venturebeat.com/technology/alibabas-small-open-source-qwen3-5-9b-beats-openais-gpt-oss-120b-and-can-run). The two smallest are aimed at phones. Alibaba's own benchmark chart shows the 9B model scoring slightly higher than OpenAI's much larger gpt-oss-120b on a graduate-level science test; that is the company's figure, not an independent one.
- **Microsoft Phi.** Microsoft announced Phi-4-mini, a 3.8-billion-parameter model, in February 2025 and [says](https://azure.microsoft.com/en-us/blog/empowering-innovation-the-next-generation-of-the-phi-family/) it "can be used on-device".

Names and versions change every few months. The pattern is steady, though: each new generation of small models does what the previous generation's mid-sized models did.

## What runs on your device, and what goes to the cloud?

On your device, the model file sits in your phone's or computer's storage, loads into its memory, and the chip works out each word of the reply. Nothing needs to leave the machine. Google's blog puts it simply for Gemini Nano: "Input, inference, and output data is processed locally."

In the cloud, the model sits on a company's servers. Your request goes over the internet, and the company's terms decide what is kept. The biggest, most capable models only exist this way: they are far too large for any phone.

Many products now mix the two. A phone might handle a quick summary on the device and send a harder request to the company's servers, sometimes without making the difference obvious. Our guide to [your data and AI chatbots](/live-with-it/your-data-and-ai-chatbots) explains what happens to what you send to the cloud.

## Why would you want AI on your own device?

**Privacy.** If the model runs locally, what you type stays local. That matters for a medical letter, a family dispute or a work document you are not allowed to share. IBM lists better privacy and security control as one of the main reasons organisations choose small models.

**It works offline.** On a plane, in the mountains or in a basement office, an on-device model keeps going. Google says Gemini Nano features keep working "without reliable internet connection". Microsoft's Phi-3 researchers ran their model on an iPhone 14 "fully offline", producing more than 12 [tokens](/glossary/token) (word pieces) a second.

**No bill per question.** You pay for the hardware once. There is no subscription, and no usage cap. Google describes "no additional cost incurred for each API call" for app makers using Gemini Nano.

**Speed for small jobs.** With no round trip to a server, short tasks such as rewording a sentence can feel instant. IBM notes quicker response times as a benefit of fewer parameters. On older or cheaper hardware the opposite can happen, and a local model can be slower than a cloud one.

**Control.** A file you have downloaded doesn't change unless you change it. A company can update or withdraw its cloud model at any time.

## What can't small models do well?

Here is the honest catch. A small model has less room to store knowledge, so it knows fewer facts and makes more of them up.

The Phi-3 researchers say their model "simply does not have the capacity to store too much 'factual knowledge'", and point to its low score on a trivia test. Their suggested fix is to pair it with a web search, which is what many apps do. Apple says the same thing in other words when it says its on-device model is not meant to be a general-knowledge chatbot. [IBM](https://www.ibm.com/topics/small-language-models) adds weaker performance on complex tasks, less ability to handle jobs outside what they were trained for, and the risk of [hallucination](/glossary/hallucination). For why every AI model invents things, see [why AI makes things up](/understand/why-ai-makes-things-up).

Other limits worth knowing:

- **Battery and heat.** Running a model makes the chip work hard. Android Authority reports that Google's AI Edge Gallery app can switch between Gemma 4 sizes depending on battery and temperature.
- **Storage.** Models take gigabytes of space on your phone or laptop.
- **Fewer guardrails.** Downloaded models don't come with a company watching for misuse. That is a feature for some people and a concern for others.

Small models shine on narrow, everyday language jobs: summarising an email, tidying a paragraph, translating a sign, sorting notes, answering questions about a document you give it. For deep research, hard maths or anything where a wrong fact matters, a large cloud model, or better still a reliable source, is the safer choice.

They are also the models people most often adapt for one job, because they are cheap to retrain. Our explainer on [fine-tuning](/understand/what-is-fine-tuning) covers how that works.

## How can an ordinary person try one?

You may already be using one: if your phone summarises notifications or proofreads text on the device, a small model is doing it.

To pick one yourself:

1. **On a phone.** Google's free AI Edge Gallery app is on both Google Play and the App Store, Android Authority reported in April 2026. It downloads a Gemma 4 model and runs it "entirely offline". Android Authority suggests E4B for flagship phones and E2B for mid-range ones or for faster replies. It needs Android 12 or iOS 17 or newer. It is a chat and experiment app, not a replacement for your phone's assistant.
2. **On a laptop or desktop.** Free apps such as LM Studio and Ollama let you browse a list of models, download one with a click or a single command, and chat with it like any chatbot, with no internet once the model is downloaded. Start with something in the 2 to 4 billion parameter range and move up if your computer copes.
3. **Test it on something you know.** Ask about a topic where you can spot mistakes, and compare the answer with a cloud chatbot. That tells you quickly what the small model is good for.

Downloaded models are just files, but the apps that run them are software like any other. Get them from the official websites or app stores.

## What hardware do you need?

Memory matters most. The model has to fit into your device's working memory (RAM), with room to spare for everything else.

- **Phones.** Recent mid-range and flagship phones can run the smallest models. Android Authority suggests Gemma 4 E2B for mid-range phones and E4B for flagships.
- **Macs.** [LM Studio](https://lmstudio.ai/docs/app/system-requirements) requires an Apple silicon Mac (M1 or newer) with macOS 14 or later, and recommends 16 GB of memory, though it says 8 GB Macs may work with smaller models. Apple silicon shares its memory between the main processor and the graphics, which suits AI well.
- **Windows and Linux PCs.** LM Studio recommends at least 16 GB of RAM on Windows and, if you have a separate graphics card, at least 4 GB of video memory. A graphics card speeds things up a lot but is not required for small models.
- **A rough guide by size.** Ollama's documentation has long given this rule: "at least 8 GB of RAM available to run the 7B models, 16 GB to run the 13B models, and 32 GB to run the 33B models."

So a laptop bought in the last few years with 16 GB of memory runs small models comfortably, and one with 8 GB can manage the smallest. Many new computers also include an NPU, a chip designed for AI sums that sips battery; our piece on [AI chips and GPUs](/understand/ai-chips-and-gpus) explains what that is. You don't need to buy anything new to try: start with what you have and see how it feels.
