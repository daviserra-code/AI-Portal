---
title: "What is RAG, and how does a chatbot look things up in your files?"
dek: "When you upload a PDF to a chatbot, or ask a company's help bot about your contract, the AI usually isn't reading everything. It searches for a few pieces, then answers from those. Knowing how that works tells you when to trust the answer."
pillar: understand
format: Explainer
author: davide-serra
datePublished: "2026-12-30"
status: approved
approvedBy: davide-serra
madeWith: ai-assisted
image: /illustrations/what-is-rag.svg
imageAlt: "A green card-index drawer full of white cards, with one yellow card flying out of it towards a speech bubble and a magnifying glass below it."
metaTitle: "What is RAG? How chatbots look things up in your files"
metaDescription: "RAG lets a chatbot search your documents, pick the relevant pieces and answer from them. How it works, where you meet it, why it still errs, and tips."
shortAnswer: "Retrieval-augmented generation, or RAG, is the method most chatbots use to answer from documents they were never trained on, such as a PDF you upload or a company's help pages. The system cuts the documents into small pieces, searches for the pieces that best match your question, pastes them into the prompt and has the AI answer from them, often with citations. It makes answers more grounded and easier to check, but it can still pick the wrong piece or make things up, so check the cited passage before you rely on it."
sources:
  - title: "Lewis et al. (arXiv): Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks (2020)"
    url: "https://arxiv.org/abs/2005.11401"
  - title: "IBM Research: What is retrieval-augmented generation?"
    url: "https://research.ibm.com/blog/retrieval-augmented-generation-RAG"
  - title: "NVIDIA Blog: What Is Retrieval-Augmented Generation, aka RAG?"
    url: "https://blogs.nvidia.com/blog/what-is-retrieval-augmented-generation/"
  - title: "OpenAI API documentation: Retrieval (semantic search and vector stores)"
    url: "https://developers.openai.com/api/docs/guides/retrieval"
  - title: "OpenAI Help Center: File uploads FAQ"
    url: "https://help.openai.com/en/articles/8555545-file-uploads-faq"
  - title: "Anthropic (Claude Help Center): Retrieval augmented generation (RAG) for projects"
    url: "https://support.claude.com/en/articles/11473015-retrieval-augmented-generation-rag-for-projects"
  - title: "Google Help: Use chat in Gemini Notebook"
    url: "https://support.google.com/notebooklm/answer/16179559?hl=en"
  - title: "Google Help: Gemini Notebook frequently asked questions"
    url: "https://support.google.com/notebooklm/answer/16269187?hl=en"
  - title: "Google Help: Gemini Notebook feedback and privacy"
    url: "https://support.google.com/notebooklm/answer/16179536?hl=en"
  - title: "Stanford HAI: AI on Trial, legal models hallucinate in 1 out of 6 (or more) benchmarking queries (May 2024)"
    url: "https://hai.stanford.edu/news/ai-trial-legal-models-hallucinate-1-out-6-or-more-benchmarking-queries"
---

When a chatbot answers a question about a document you gave it, it is usually not reading the whole thing. It searches the document for a handful of passages that look relevant, pastes those into its instructions, and writes an answer from them. That technique is called retrieval-augmented generation, or RAG.

It is behind most "chat with your PDF" features, company help bots that know the small print, and notebook-style research tools. It is also why those tools sometimes miss something that is plainly in the file.

## What problem does retrieval solve?

A [large language model](/glossary/large-language-model), the kind of AI behind a [chatbot](/glossary/chatbot), learns from a huge pile of [training data](/glossary/training-data) up to a cut-off date. It knows nothing about your tenancy agreement, your employer's holiday policy or last week's price list. Ask anyway and it may guess, which is how [hallucinations](/glossary/hallucination) happen.

The obvious fix is to give it the document. But a model can only take in a limited amount of text at once, its [context window](/glossary/context-window), measured in [tokens](/glossary/token) (a token is roughly a word or part of one). A company's whole help centre, or a folder of reports, is often too big to fit. Our explainer on [context windows and memory](/understand/context-windows-and-memory) covers that limit in detail.

Retrieval gets round it by sending the model only the parts it needs. IBM Research's Luis Lastras [describes it](https://research.ibm.com/blog/retrieval-augmented-generation-RAG) as "the difference between an open-book and a closed-book exam": the model browses the material "as opposed to trying to remember facts from memory."

## Where did the idea come from?

The name comes from a [2020 research paper](https://arxiv.org/abs/2005.11401) by Patrick Lewis and 11 co-authors. They paired a language model with a searchable index of Wikipedia and reported that answers came out more specific and more factual than from the model alone.

Lewis has since apologised for the clunky acronym. "We definitely would have put more thought into the name had we known our work would become so widespread," he told the [NVIDIA blog](https://blogs.nvidia.com/blog/what-is-retrieval-augmented-generation/).

## How does a chatbot look things up in your documents?

The details differ from product to product, but the steps are broadly the same.

1. **Cut the documents into chunks.** Each file is split into short passages, a few paragraphs each. OpenAI's developer documentation shows chunk sizes set in tokens, with a little overlap between neighbouring chunks so a sentence isn't lost at the join.
2. **Turn each chunk into numbers.** An "embedding" is a list of numbers that captures roughly what a passage means, so passages about similar things get similar numbers. NVIDIA's explainer says these are stored in what are "sometimes called vector databases".
3. **Search when you ask.** Your question is turned into numbers the same way, and the system pulls out the chunks whose numbers are closest. This finds passages by meaning, not just matching words.
4. **Paste the best chunks into the prompt.** The model receives your question plus those passages, usually with an instruction to answer from them.
5. **Answer, ideally with citations.** The model writes a reply and points to the passages it used, so you can check.

OpenAI's [retrieval documentation](https://developers.openai.com/api/docs/guides/retrieval) gives a neat example of why step 3 matters. For the question "When did we go to the moon?", the passage "The first lunar landing occurred in July of 1969" shares no words with the question, yet scores highest on meaning. "When I ate the moon cake, it was delicious" shares more words and scores lower. A plain keyword search would have ranked them the other way round.

If you've read our piece on [how AI search works](/understand/how-ai-search-works), this will sound familiar. AI search does the same thing with the open web. This article is about the private version: your files, or a company's own documents.

## Where will you meet it?

- **Uploading a file to a chatbot.** When you attach a long PDF and ask questions about it, the assistant may search inside it rather than read every page. Anthropic says its Claude projects switch to retrieval automatically "when your project approaches or exceeds the context window limits," which it says [expands a project's capacity](https://support.claude.com/en/articles/11473015-retrieval-augmented-generation-rag-for-projects) "by up to 10x." Below that size, the whole project is read in full.
- **Notebook-style tools.** Google's notebook tool, which its help pages now call Gemini Notebook, lets you add your own sources and chat with them. Google says chat responses there ["only use data from your sources"](https://support.google.com/notebooklm/answer/16179559?hl=en) and cite them with direct quotes you can click to see in context. Its [FAQ](https://support.google.com/notebooklm/answer/16269187?hl=en) puts the limit at 500,000 words per source.
- **Company help bots.** A bank, airline or council chatbot that answers questions about its own policies is very likely working this way, retrieving from the organisation's help pages and documents. Companies rarely say exactly how theirs is built.
- **Tools at work.** Many workplace assistants search a firm's shared drives, wikis or email. IBM notes that one appeal for businesses is that they can update the documents instead of retraining the model, which costs less. Retraining is the alternative our page on [fine-tuning](/understand/what-is-fine-tuning) explains.

## Does RAG stop chatbots making things up?

It reduces the problem. It does not remove it.

The clearest evidence comes from law, where vendors sold retrieval as the cure. In 2024 researchers at Stanford's RegLab and Human-Centered AI institute tested AI legal research tools built on RAG with more than 200 legal questions. [They report](https://hai.stanford.edu/news/ai-trial-legal-models-hallucinate-1-out-6-or-more-benchmarking-queries) that Lexis+ AI and Ask Practical Law AI gave incorrect answers more than 17% of the time, and Westlaw AI-Assisted Research more than 34% of the time. That was better than general chatbots in the team's earlier study, but some providers had claimed their tools were "hallucination-free" or avoided hallucinations, and the researchers say those claims came without hard evidence. "Based on what we know, legal hallucinations have not been solved," they write.

The Stanford team points to several ways retrieval fails, and they apply well beyond law.

- **The wrong chunk comes back.** Search can miss the passage that matters, or return one that looks similar but answers a different question. The model then answers confidently from the wrong text.
- **The right document doesn't apply.** A passage can be accurate and still beside the point: an old version of a policy, a rule for another country, the terms for a different product.
- **The model goes along with you.** If your question contains a false premise, the system may accept it rather than correct you. Researchers call this sycophancy.
- **The model mixes in what it "knows".** Retrieval doesn't switch off the model's training. A sentence may come from memory rather than your file, sitting next to a citation that doesn't back it up.

Outdated documents are a quieter risk. A help bot is only as current as the pages it searches. If nobody removed last year's price list, it can be retrieved and quoted. Our guide to [why AI makes things up](/understand/why-ai-makes-things-up) covers the wider problem.

## What happens to the files you upload?

Retrieval means your file is processed and usually stored for a while so it can be searched. What happens next depends on the service and your account type.

OpenAI's [file uploads FAQ](https://help.openai.com/en/articles/8555545-file-uploads-faq) says files in a chat are kept for as long as the chat is, and deleted within 30 days of you deleting that chat, with some exceptions. Google says [uploads from work and school accounts](https://support.google.com/notebooklm/answer/16179536?hl=en) in its notebook tool are not used to train AI models and are not seen by human reviewers. For other users, it says feedback you give, such as a thumbs up or down, may be reviewed by trained staff and kept for up to three years, disconnected from your account, and it asks you not to include confidential information in feedback.

The practical rule: don't upload anything to a personal account that you wouldn't want stored on a company's servers. For work documents, use the tool your employer has approved. Our guide on [your data and AI chatbots](/live-with-it/your-data-and-ai-chatbots) shows where the privacy settings are.

## How do you get better answers from your documents?

- **Ask specific questions.** "What is the notice period in section 4?" retrieves better than "summarise the important bits", because the search has something to match.
- **Use the words the document uses.** If the contract says "termination", ask about termination, not "quitting".
- **Click the citation.** Find the quoted sentence in the original and read the lines around it. If you can't find it, treat the claim as unsupported.
- **Ask for a quote.** Asking the chatbot to quote the passage word for word makes a wrong answer easier to spot.
- **Be wary of "it's not in the document".** The search may simply have missed it. Try rephrasing, or check by hand.
- **Clean up your sources.** Remove old versions and duplicates, and prefer text-based files. OpenAI's FAQ says PDFs made only of images, such as some scans, are not supported.
- **Don't treat it as a lawyer, doctor or accountant.** The Stanford results came from tools built for professionals. For anything with legal, medical or money consequences, use the answer to find the right passage, then read it yourself.
