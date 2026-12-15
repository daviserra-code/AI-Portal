---
title: "How does AI search work, and why do answers cite sources?"
dek: "Google, ChatGPT and Perplexity now write you an answer instead of handing you a list of links. Knowing how that answer is put together tells you when to trust it and what to click."
pillar: understand
format: Explainer
author: davide-serra
datePublished: "2026-12-11"
status: approved
approvedBy: davide-serra
madeWith: ai-assisted
image: /illustrations/how-ai-search-works.svg
imageAlt: "A magnifying glass lying on a stack of three paper pages, with a thread running from the top page up to a speech bubble that holds a few lines and a yellow dot."
metaTitle: "How AI search works, and why its answers cite sources"
metaDescription: "AI search fetches web pages, then has a language model write an answer from them. Why it shows citations, how often they are wrong, and how to check one."
shortAnswer: "AI search tools such as Google's AI Overviews and AI Mode, ChatGPT search and Perplexity work in two steps: they run web searches and pull in matching pages, then a language model writes an answer from what it found and links the pages it used. The links are there so you can check the answer, and you should: independent studies keep finding citations that are missing, wrong or that don't back up the sentence they sit next to."
sources:
  - title: "Google Search Central: AI features and your website"
    url: "https://developers.google.com/search/docs/appearance/ai-features"
  - title: "Google: Introducing AI Mode in the UK"
    url: "https://blog.google/around-the-globe/google-europe/united-kingdom/ai-mode-search-uk/"
  - title: "Google: A new era for AI Search (I/O 2026)"
    url: "https://blog.google/products-and-platforms/products/search/search-io-2026/"
  - title: "Google: AI in Search is driving more queries and higher quality clicks"
    url: "https://blog.google/products-and-platforms/products/search/ai-search-driving-more-queries-higher-quality-clicks/"
  - title: "OpenAI Help Center: ChatGPT search"
    url: "https://help.openai.com/en/articles/9237897-chatgpt-search"
  - title: "OpenAI: Overview of OpenAI crawlers"
    url: "https://developers.openai.com/api/docs/bots"
  - title: "Perplexity Help Center: How does Perplexity work?"
    url: "https://www.perplexity.ai/help-center/en/articles/10352895-how-does-perplexity-work"
  - title: "Lewis et al.: Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks (arXiv)"
    url: "https://arxiv.org/abs/2005.11401"
  - title: "Columbia Journalism Review (Tow Center): AI search has a citation problem"
    url: "https://www.cjr.org/tow-center/we-compared-eight-ai-search-engines-theyre-all-bad-at-citing-news.php"
  - title: "European Broadcasting Union: AI's systemic distortion of news is consistent across languages and territories"
    url: "https://www.ebu.ch/news/2025/10/ai-s-systemic-distortion-of-news-is-consistent-across-languages-and-territories-international-study-by-public-service-broadcaste"
  - title: "Washington University in St. Louis: WashU research finds gaps in Google AI Overview citations, claims"
    url: "https://source.washu.edu/2026/09/washu-research-finds-gaps-in-google-ai-overview-citations-claims/"
  - title: "Pew Research Center: Google users are less likely to click on links when an AI summary appears in the results"
    url: "https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/"
---

When you ask an AI search tool a question, two different things happen. First, software runs ordinary web searches and collects pages that look relevant. Then a [large language model](/glossary/large-language-model), the same kind of AI that powers a [chatbot](/glossary/chatbot), reads those pages and writes an answer in its own words, with links to the pages it drew on.

Engineers call this "retrieval-augmented generation", or RAG: retrieve first, then generate. Almost everything useful and everything risky about AI search follows from that two-step design.

## What happens between typing a question and getting an answer?

Take Google's AI Mode. Google says it uses a "query fan-out" technique, "breaking down your question into subtopics and issuing a multitude of queries simultaneously on your behalf." Google's guidance for website owners gives an example: a question about fixing a lawn full of weeds might set off related searches such as "best herbicides for lawns."

Each of those searches returns pages from Google's normal index. The model then gets the question plus the text of the best results, and writes a single answer. Google says its AI features show "prominent, clickable links to relevant web pages that support the information in the response."

The others work along the same lines. OpenAI's help centre says ChatGPT searches automatically when "your question might benefit from information on the web", and that search queries, with personal details removed, may be shared with outside providers "such as Bing." Perplexity says it searches "the internet in real-time" and "compiles the most relevant insights into a coherent, easy-to-understand answer", with "numbered citations linking to the original sources."

So the answer you read is not a search result. It is a piece of writing produced on the spot by a model that has just skimmed a handful of web pages. Our explainer on [how chatbots work](/understand/how-chatbots-work) covers what the model itself is doing when it writes.

## Why not just let the AI answer from memory?

Because a model's memory is fixed and fuzzy. A language model learns from a huge pile of [training data](/glossary/training-data) up to a cut-off date, and it stores patterns, not a library of documents. Ask it about yesterday's news or a small local business and it has nothing reliable to go on, so it may fill the gap with something plausible. That is the problem known as [hallucination](/glossary/hallucination), covered in [why AI makes things up](/understand/why-ai-makes-things-up).

Retrieval is the fix researchers proposed. The 2020 paper by Patrick Lewis and colleagues that introduced the term RAG pointed out that "providing provenance for their decisions and updating their world knowledge remain open research problems" for models working from memory alone. Fetching fresh documents at the moment of the question deals with both: the information can be current, and the system can show where it came from.

## Why do the answers show citations?

Partly for you, partly for everyone else.

For you, a citation is a receipt. It lets you see which page a claim came from and judge whether that page is any good. A sentence about a medicine backed by a national health service page deserves more trust than one backed by an anonymous forum post.

For websites, citations are the way AI search still sends visitors. Google's guidance says that to appear as a link in AI Overviews or AI Mode, a page simply has to be indexed and eligible to show in normal Search with a snippet, and that "you don't need to create new machine readable files, AI text files, markup, or Markdown." OpenAI's crawler documentation says the same about ChatGPT from the other direction: sites that block its search crawler, called OAI-SearchBot, "will not be shown in ChatGPT search answers."

What a citation does not do is prove the sentence next to it. The model writes the answer and attaches the links, and those are two steps that can come apart.

## How often are the citations wrong?

More often than the neat little link icons suggest. Three studies are worth knowing, each measuring something different.

**Finding the source of a news article.** In early 2025 the Tow Center for Digital Journalism at Columbia University gave eight AI search tools short excerpts from real news articles and asked each to name the headline, publisher, date and web address: 1,600 queries in all. [Columbia Journalism Review reported](https://www.cjr.org/tow-center/we-compared-eight-ai-search-engines-theyre-all-bad-at-citing-news.php) that, taken together, the tools got more than 60% of them wrong. Perplexity was wrong 37% of the time and xAI's Grok 3 94% of the time. More than half of Gemini's and Grok 3's answers cited made-up or broken links; for Grok 3, 154 of 200 citations led to error pages. The tools rarely admitted doubt. ChatGPT misidentified 134 of 200 articles and never declined to answer.

**Answering questions about the news.** In October 2025 the European Broadcasting Union published research led by the BBC in which 22 public broadcasters in 18 countries reviewed more than 3,000 answers from ChatGPT, Copilot, Gemini and Perplexity. [The EBU reports](https://www.ebu.ch/news/2025/10/ai-s-systemic-distortion-of-news-is-consistent-across-languages-and-territories-international-study-by-public-service-broadcaste) that 45% of answers had at least one significant issue, and 31% had serious sourcing problems, which it describes as "missing, misleading, or incorrect attributions." Gemini had significant issues in 76% of its answers, largely because of poor sourcing.

**Checking Google's AI Overviews claim by claim.** The most recent study comes from Washington University in St. Louis. Researchers collected AI Overviews from 55,393 Google searches between March and April 2026 and checked 98,020 claims against the pages each overview cited. [According to the university](https://source.washu.edu/2026/09/washu-research-finds-gaps-in-google-ai-overview-citations-claims/), about 89% of claims were supported by the cited pages. Around 7% could not be found in the cited text and 4% were contradicted by it. Only 41.9% of overviews were backed by their sources from start to finish. The researchers call their 11% an upper limit, and the paper was due to be presented at a conference in October 2026. "Readers still need to check what they're told, even when the citations look trustworthy," said Jacob Montgomery, one of the authors.

These numbers are not directly comparable. The tests differ, the tools change every few months, and a hard test (identify this exact article) will look worse than an everyday one. But they point the same way. The answer often sounds more certain than its sources are.

## Why do the citations go wrong?

There are a few common failures, and the studies above found examples of each.

- **The model blends sources.** It reads several pages and writes one smooth paragraph. A detail from page A ends up next to a link to page B.
- **The model adds what it "knows".** Retrieval doesn't switch off the model's memory. A sentence may come from training rather than from any cited page, with a nearby link lending it borrowed authority.
- **The wrong copy gets cited.** The Tow Center found tools linking to reposted copies of articles rather than the original, including a Yahoo News copy of a USA Today story.
- **The link itself is invented.** A web address is just text to a language model, and it can produce one that looks right and leads nowhere.
- **The source is weak.** Retrieval finds what ranks, not what is true. A fluent summary of a poor page is still poor.

## What does this mean for websites?

AI search reads the web so that people don't have to, which changes who gets the visit. In a Pew Research Center study of 900 US adults' Google searches in March 2025, [users clicked an ordinary search result](https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/) on 8% of visits when an AI summary appeared, against 15% when none did. They clicked a link inside the summary on just 1% of visits.

Google disputes the alarm. In August 2025 its head of Search, Liz Reid, wrote that total clicks from Search to websites had been "relatively stable year-over-year" and that reports of dramatic declines rested on flawed methods. Both claims can be partly true: total traffic can hold steady while particular sites, often the ones whose answers are easiest to summarise, lose out.

The stakes are growing. In May 2026 Google said AI Mode had "surpassed one billion monthly users." For publishers, shops and anyone who earns from visitors, being the cited page is becoming as important as ranking first.

## How do you check an AI search answer?

You don't need to check everything. Check what matters.

1. **Click the citation for any fact you will act on.** Find the sentence on the page. If you can't, treat the claim as unsupported. The WashU study suggests that will happen to roughly one claim in ten in AI Overviews.
2. **Look at who the source is.** An official body, the original publisher or a named expert is worth more than a forum, a reposted copy or a site you have never heard of.
3. **Watch for links that don't open.** A dead or mismatched link is a warning about the whole answer, not just that line.
4. **Be extra careful with news, health, money and law.** These are where the studies found the most damaging errors, and where a wrong answer costs most. For health questions, see [using AI for health questions](/live-with-it/ai-and-health-questions).
5. **Check dates.** An answer can cite a real page that is years out of date.
6. **Compare with a second route.** Run an ordinary search, try another assistant, or go straight to the source you would have trusted anyway. If you are choosing between tools, [our comparison of AI assistants](/use/chatbots-compared) covers which ones search the web.
