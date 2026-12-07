---
title: "How does AI translation work, and how good is it now?"
dek: "Translation apps now handle menus, messages and even live conversations through your earbuds. Here is how they work, where they are close to a professional, and where they still get things badly wrong."
pillar: understand
format: Explainer
author: davide-serra
datePublished: "2026-12-07"
status: approved
approvedBy: davide-serra
madeWith: ai-assisted
image: /illustrations/how-ai-translation-works.svg
imageAlt: "Two speech bubbles of different colours joined by a curved arrow, with a small earbud resting below them."
metaTitle: "How AI translation works, and how good it is now"
metaDescription: "How AI translation works, where it matches professionals, where it fails (rare languages, medical and legal text, tone), and live translation on phones."
shortAnswer: "AI translation uses neural networks trained on huge amounts of text that already exists in two languages, so it learns to turn whole sentences, not single words, into another language. For common language pairs such as English and Spanish it is now close to a professional for everyday text, but it is much weaker in less widely written languages and still makes serious errors in medical, legal and emotional material, so get a human to check anything important."
sources:
  - title: "Google Research: A Neural Network for Machine Translation, at Production Scale (2016)"
    url: "https://research.google/blog/a-neural-network-for-machine-translation-at-production-scale/"
  - title: "Google Research: Transformer, a novel neural network architecture for language understanding (2017)"
    url: "https://research.google/blog/transformer-a-novel-neural-network-architecture-for-language-understanding/"
  - title: "Nature: Scaling neural machine translation to 200 languages (NLLB Team, 2024)"
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11208141"
  - title: "Google: 110 new languages are coming to Google Translate (2024)"
    url: "https://blog.google/products/translate/google-translate-new-languages-2024/"
  - title: "Findings of the WMT25 General Machine Translation Shared Task (ACL Anthology)"
    url: "https://aclanthology.org/2025.wmt-1.22.pdf"
  - title: "JAMA Network Open: Accuracy of Artificial Intelligence vs Professionally Translated Discharge Instructions (2025)"
    url: "https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2839035"
  - title: "Context (Thomson Reuters Foundation): AI's 'insane' translation mistakes endanger US asylum cases"
    url: "https://www.context.news/ai/ais-insane-translation-mistakes-endanger-us-asylum-cases"
  - title: "Vanmassenhove: Gender Bias in Machine Translation and The Era of Large Language Models (arXiv)"
    url: "https://arxiv.org/pdf/2401.10016"
  - title: "Google: Bringing state-of-the-art Gemini translation capabilities to Google Translate (December 2025)"
    url: "https://blog.google/products/search/gemini-capabilities-translation-upgrades/"
  - title: "Google: Live translate with headphones comes to iOS and more countries (March 2026)"
    url: "https://blog.google/products-and-platforms/products/translate/live-translate-with-headphones/"
  - title: "Apple Support: Use Live Translation with your AirPods"
    url: "https://support.apple.com/en-us/123185"
  - title: "Apple Newsroom: Live Translation on AirPods expands to the EU (November 2025)"
    url: "https://www.apple.com/ie/newsroom/2025/11/live-translation-on-airpods-expands-to-the-eu/"
  - title: "Google Pixel Help: Voice Translate and Live Translate for calls"
    url: "https://support.google.com/pixelphone/answer/16477051?hl=en"
  - title: "Samsung Support (Ireland): How to use Live Translate for phone calls with Galaxy AI"
    url: "https://www.samsung.com/ie/support/mobile-devices/how-to-use-live-translate-for-phone-calls-on-the-galaxy-s24/"
---

Modern translation apps do not look words up in a dictionary. They read the whole sentence, work out its meaning from millions of past examples, and write a new sentence in the other language. That is why they have become so much better in the past ten years, and also why their mistakes can be hard to spot: a wrong translation usually reads just as smoothly as a right one.

## How did translation apps work before AI?

For a long time, computer translation chopped sentences into pieces. Google described its older system as one that "breaks an input sentence into words and phrases to be translated largely independently." The results were the stiff, word-by-word translations many people still associate with the phrase "Google Translate".

In September 2016 Google announced it was moving Translate to neural machine translation, which uses a [neural network](/glossary/neural-network): a program loosely inspired by the brain that learns patterns from examples instead of following hand-written rules. The key change, in Google's words, was that the new system "considers the entire input sentence as a unit for translation." In side-by-side tests rated by people, Google said it cut translation errors by 55% to 85% on several major language pairs.

## How does neural translation actually work?

The system learns from [training data](/glossary/training-data): enormous collections of texts that already exist in two languages, such as official documents, subtitles and websites published in several languages. By seeing the same meaning expressed in both, it learns how a sentence in one language tends to come out in the other. It does not memorise rules; it learns what people tend to write in this kind of sentence, next to these other words.

In 2017 Google researchers introduced a design called the Transformer, which they first tested on translation. Its trick is called attention: for every word, the model looks at every other word in the sentence and weighs how much each one matters. Google's example was the word "it" in two English sentences, one where "it" means an animal and one where it means a street. French needs a different word for each, because "animal" and "street" have different grammatical genders. The Transformer worked out which noun "it" pointed to and translated both correctly, where Google's system at the time did not.

That same Transformer design is what sits inside today's [large language models](/glossary/large-language-model), the technology behind ChatGPT, Gemini and Claude. See [how chatbots work](/understand/how-chatbots-work) and [how AI models are trained](/understand/how-ai-models-are-trained) for more.

## What changes when a chatbot does the translating?

A dedicated translation system does one job: text in, translation out. A chatbot has read far more of everything, so it can use context in a way older tools could not. You can tell it who the text is for, ask it to keep a formal tone, or ask it to explain an idiom rather than translate it word for word.

Google Translate now uses Google's Gemini model for exactly this. In December 2025 Google said Gemini helps with "phrases with more nuanced meanings like idioms, local expressions or slang." Its example was the English idiom "stealing my thunder", which Gemini translates by what it means rather than by its words, at first only in the US and India.

The flip side: a chatbot can also add things that were not there, smooth over a sentence it did not understand, or drop a line. This habit is called a [hallucination](/glossary/hallucination); see [why AI makes things up](/understand/why-ai-makes-things-up).

## How good is it now?

The best independent yardstick is WMT, an annual research competition where translation systems are scored by professional human annotators. Its 2025 round compared 60 systems, including commercial AI models and online translation services, on deliberately hard test texts in 15 language pairs with human scoring.

Google's Gemini 2.5 Pro came out on top overall, in the leading group for 14 of the 15 pairs. More striking, translations made by human professionals were in the leading group for only six of the 15 pairs. The organisers did not conclude that machines now beat people. They said the result "highlights the inherent difficulty of translation", noted that it might reflect the annotators' own preferences, and pointed out that the human translations were not necessarily free of errors or polished the way published translations are.

The same report also shows where systems still struggle:

- **Speech.** Text taken from automatic transcripts of spoken video was the hardest kind to translate, partly because errors in the transcript carried through.
- **Long documents.** The organisers call "failure to translate a document at once" one of the key limitations of current AI models. Some models completed full documents almost every time; one smaller model managed only 27%.
- **Rarer languages.** English to Maasai, one of the two least-resourced languages in the test, scored far below everything else.
- **Messy input.** The organisers write that the best systems still struggle with "non-standard input".

For a reader, the short version: for widely written languages and ordinary text, the best AI translation is now in the same range as a quick professional one. That does not hold for every app, language or kind of text.

## Why are some languages so much worse?

Because the systems learn from examples, a language with little text online gets a weaker translator. Researchers on Meta's No Language Left Behind project, writing in Nature in June 2024, called a language "very low-resource" when it has fewer than 100,000 example sentence pairs across all other languages, compared with a million or more for a well-served language. Their model covered 200 languages and improved quality by an average of 44% on a standard automatic score, but the authors themselves said it "still has its limitations".

Google added 110 languages to Translate in June 2024 using its PaLM 2 model, including Cantonese, Tamazight, Manx and Tok Pisin, covering more than 614 million speakers. Google also noted a harder problem: "many languages have no one standard form", so the system has to pick the most common variety, and speakers of others may find it odd.

A clear real-world example comes from medicine. In a study published in JAMA Network Open in September 2025, doctors at the University of Washington and Seattle Children's Hospital compared hospital discharge instructions translated by Microsoft's Azure AI Translator with professional translations, scored blind by professional translators. In Spanish, the AI did about as well as the professionals on accuracy, with clinically important errors in 7% of sections for both. In Chinese, Vietnamese and Somali it was clearly worse. For Somali, 92% of AI-translated sections contained an error that could matter for a patient's care, against 13% for professional translations. The authors said using AI here "will require special attention to languages of lesser diffusion."

## Where does it still go wrong?

**Medical, legal and official text.** Here one wrong word can change a dose, a date or a legal claim. The Thomson Reuters Foundation's news site Context reported in 2023 on US asylum cases harmed by AI translation. In one application, a translator found the city and state names wrong and sentences reversed, and said that was the version sent to the court. One expert told Context the risk of errors going "uncaught is really, really high" when the person relying on the translation speaks only one language. Our guide to [AI for paperwork](/use/ai-for-paperwork) explains when an official body needs a certified human translation.

**Tone and politeness.** Many languages mark respect or formality in ways English does not, so a translation can be right in meaning but wrong in manner: too blunt for a landlord, too stiff for a friend. Chatbots can adjust this if you ask, but they cannot know the relationship unless you tell them.

**Gender and stereotypes.** When the source language does not mark gender and the target language must, the system has to guess. A 2024 chapter by the researcher Eva Vanmassenhove reviews studies showing translation systems defaulting to stereotypes: Google Translate rendered the gender-neutral Hungarian pronoun as "she" for sewing and cooking and "he" for teaching and reading, and her own test of ChatGPT translating English into Italian found "a (strong) male bias". This is a form of [bias](/glossary/bias) learned from the training text.

**Names, numbers and rare words.** Even Google's 2016 announcement admitted the system could make errors "a human translator would never make, like dropping words and mistranslating proper names or rare terms." That remains the first thing to check.

Our guide to [using AI for emails, summaries and translations](/use/ai-for-everyday-writing) has prompts for safer translation, including asking the AI to translate its own version back so you can check the meaning.

## What about live translation on phones and earbuds?

Speech translation chains three steps: the phone turns speech into text, translates the text, then speaks the result in a synthetic voice. Each step can add errors, and as WMT found, mistakes in the transcript carry through. Noise, accents and people talking over each other make it harder.

Several services now do this in real time:

- **Google Translate with any headphones.** Google launched a beta in December 2025 that plays live translations through any pair of headphones and covers more than 70 languages, aiming to keep each speaker's tone and rhythm. In March 2026 Google brought it to iPhone and added France, Germany, Italy, Japan, Spain, Thailand and the UK.
- **AirPods.** Apple's Live Translation works with recent AirPods and an iPhone 15 Pro or later with Apple Intelligence turned on. Apple says all processing happens on the iPhone. If the other person has no AirPods, the iPhone can show them a live transcript in their own language. After a delay, Apple said in November 2025 that it would reach the EU the following month. Supported languages include English, French, German, Italian, Portuguese, Spanish, Japanese, Korean and Chinese. Apple's own support page warns that results "may be inaccurate, unexpected, or offensive."
- **Phone calls.** On Pixel 10 and later, Google's Voice Translate (called Live Translate on Pixel 11) translates calls between English and ten languages and can mimic your own voice. Google says it works without an internet connection and that both sides hear a short announcement first. Samsung's Live Translate translates calls on the device after you download language packs, and says "translation results and quality may vary each time."

These tools are good for travel, shopping and chatting with a neighbour, not for replacing an interpreter at a doctor's, a police station or a job interview. Our guide to [AI on your phone](/use/ai-on-your-phone) covers what stays on the device and what goes to the cloud, and [planning a trip with AI](/use/planning-a-trip-with-ai) has more travel tips. Because these apps can copy a voice, it is also worth knowing how [voice clone scams](/live-with-it/ai-voice-clone-scams) work.

## How should you use AI translation, then?

A simple rule: the more it costs to be wrong, the more a human needs to be involved.

- **Getting the gist** of a menu, a sign, a news story or a message from a relative: AI is usually fine.
- **Writing something that matters** to a person, a landlord or an employer: use AI for the draft, then have someone who knows the language read it, or at least check a translation back into your language.
- **Health, legal, money and official papers:** use a professional, especially for less widely spoken languages, where the evidence shows AI is weakest.
- **Private material:** what you paste into an online translator or chatbot may be stored. See [your data and AI chatbots](/live-with-it/your-data-and-ai-chatbots).

If you want to learn a language rather than translate it, our guide to [using AI to learn](/use/using-ai-to-learn) covers that.
