---
title: "What is an embedding, and how does AI find things that are alike?"
dek: "When your phone finds \"dog on beach\" in your photos, or a music app suggests a song you end up loving, there is usually an embedding behind it. It is a simple idea that quietly runs much of modern AI, with some catches worth knowing."
pillar: understand
format: Explainer
author: davide-serra
datePublished: "2026-12-30"
status: approved
approvedBy: davide-serra
madeWith: ai-assisted
image: /illustrations/what-is-an-embedding.svg
imageAlt: "A green sheet scattered with white dots, and a pink-handled magnifying glass over three dots huddled close together, one of them yellow."
metaTitle: "What is an embedding? How AI finds things that are alike"
metaDescription: "An embedding turns words, photos or songs into a list of numbers that captures meaning, so AI can find similar things. How it works, uses and risks."
shortAnswer: "An embedding is a list of numbers that an AI uses to stand for a piece of text, a photo or a song, arranged so that things with similar meanings get similar numbers. Because similar things end up close together, a computer can find matches by measuring distance, which is how meaning-based search, recommendations, photo search and spam filters work. Embeddings also soak up the biases in their training data, and research shows they can sometimes be turned back into the original text, so they are not as anonymous as they look."
sources:
  - title: "Mikolov et al. (arXiv): Efficient Estimation of Word Representations in Vector Space (2013)"
    url: "https://arxiv.org/abs/1301.3781"
  - title: "Mikolov et al. (ar5iv full text): Efficient Estimation of Word Representations in Vector Space (2013)"
    url: "https://ar5iv.labs.arxiv.org/html/1301.3781"
  - title: "OpenAI API documentation: Vector embeddings guide"
    url: "https://developers.openai.com/api/docs/guides/embeddings"
  - title: "OpenAI: CLIP, connecting text and images (5 January 2021)"
    url: "https://openai.com/index/clip/"
  - title: "Bolukbasi et al. (arXiv): Man is to Computer Programmer as Woman is to Homemaker? Debiasing Word Embeddings (July 2016)"
    url: "https://www.arxiv.org/abs/1607.06520"
  - title: "Morris et al. (arXiv): Text Embeddings Reveal (Almost) As Much As Text (October 2023)"
    url: "https://arxiv.org/abs/2310.06816v1"
  - title: "Google Security Blog: Improving text classification resilience and efficiency with RETVec (29 November 2023)"
    url: "https://security.googleblog.com/2023/11/improving-text-classification.html"
---

An embedding is a way of turning something a computer can't measure, like the meaning of a word, into something it can: a list of numbers. The trick is that the numbers are chosen so that things with similar meanings get similar lists. Once that is true, "find me things like this" becomes a simple maths problem.

That one idea sits behind search boxes that understand what you meant, apps that suggest the next song, and the way a chatbot looks things up in your files.

## How can a word become a list of numbers?

Imagine describing every animal with three scores out of ten: how big it is, how fluffy it is and how likely it is to live in your house. A cat might be 3, 8 and 9. A dog might be 5, 7 and 9. A whale might be 10, 0 and 0. Now cat and dog have similar lists, and the whale sits far away from both. You have made a tiny embedding by hand.

AI does the same thing, but with hundreds or thousands of scores, and nobody picks them. A [neural network](/glossary/neural-network) learns them by reading huge amounts of text and noticing which words turn up in similar company. "Coffee" and "tea" appear next to "cup", "morning" and "drink", so they end up with similar numbers. The individual scores rarely mean anything a person could name, such as "fluffiness". It is the overall pattern that carries the meaning.

The lists are long. OpenAI's [developer guide](https://developers.openai.com/api/docs/guides/embeddings) says its current text embedding models produce lists of 1,536 or 3,072 numbers by default. The guide defines an embedding simply as "a vector (list) of floating point numbers", where "vector" is the maths word for an ordered list and "floating point" means numbers with decimals.

## What does "king minus man plus woman" have to do with it?

This is the example that made embeddings famous. In 2013, a team led by Tomas Mikolov [published a method](https://arxiv.org/abs/1301.3781), later known as word2vec, that could learn good word embeddings from a 1.6 billion word dataset in under a day.

The surprise was what you could do with the numbers. In the paper, the researchers take the list for "king", subtract the list for "man" and add the list for "woman". The result, they write, is a list that "is closest to the vector representation of the word Queen". The [same paper](https://ar5iv.labs.arxiv.org/html/1301.3781) shows relationships like "France is to Paris as Germany is to Berlin" being captured in the same way.

Nobody told the model about royalty, gender or capital cities. It picked up those relationships from how words are used. That was strong evidence that a list of numbers could hold something close to meaning, and it opened the door to much of what followed, including today's [large language models](/glossary/large-language-model), which build on the same idea.

## How does the computer decide two things are alike?

By measuring distance. Picture every embedding as a dot on a map. With two numbers per item the map is flat, like a page; with three it is a room. Real embeddings have hundreds of directions, which no one can picture, but the maths works the same way.

Similar things end up as nearby dots. OpenAI's guide puts it plainly: "small distances suggest high relatedness and large distances suggest low relatedness." So a search system turns your question into an embedding, then looks for the stored items whose dots sit closest to it. A common way to measure closeness, used in OpenAI's own examples, is called cosine similarity. It checks whether two lists point in roughly the same direction, a bit like asking whether two arrows on a map are aimed the same way.

This is why meaning-based search can find a page about "fixing a dripping tap" when you typed "leaky faucet repair". The words don't match, but the dots are close.

## Where do I meet embeddings in everyday life?

More often than you might expect. OpenAI's guide lists the common uses as search, grouping similar texts, recommendations, spotting unusual items and sorting things into categories. In practice, that looks like this:

- **Search that understands you.** Many search boxes now match on meaning as well as exact words. Our explainer on [how AI search works](/understand/how-ai-search-works) covers how search engines build answers on top of this.
- **Recommendations.** If you liked one film, book or product, a system can suggest others whose embeddings sit nearby. Music apps can do the same with songs and listening habits, which is part of the story in our piece on [AI and music](/live-with-it/ai-and-music).
- **Photo search.** Phone galleries that let you type "dog on beach" and find the right pictures, without you ever tagging them, rely on embeddings that place photos and words on the same map. See our guide to [AI for your photos](/use/ai-for-your-photos).
- **Spam filters.** Google [said in November 2023](https://security.googleblog.com/2023/11/improving-text-classification.html) that a new component for turning email text into numbers, called RETVec, improved Gmail's spam detection rate by 38% over its previous system and cut false alarms by 19.4%. Spammers use tricks like look-alike characters and invisible letters, and Google designed RETVec to cope with them.
- **Chatbots that read your files.** When you upload a PDF to a chatbot, it usually cuts the document into pieces, turns each piece into an embedding, and pulls out the pieces closest to your question. That method is called RAG, and we explain it step by step in [what is RAG](/understand/what-is-rag).

## Can pictures and words share the same map?

Yes, and that is what makes photo search work. In January 2021, OpenAI [introduced CLIP](https://openai.com/index/clip/), a model that learns from pairs of images and captions found on the public internet. During training, CLIP is shown a picture and has to pick which of 32,768 text snippets was really paired with it. Over time, a photo of a dog and the words "a photo of a dog" end up close together.

Once images and text live on one map, you can search pictures with words, or sort pictures into categories nobody trained it on, just by writing a description. Models that handle several kinds of input like this are called [multimodal](/glossary/multimodal); our explainer on [multimodal AI](/understand/what-is-multimodal-ai) goes further.

OpenAI's own write-up is frank about the limits. It says CLIP struggles with more abstract tasks such as counting objects, and that its results "can be sensitive to wording or phrasing", so two slightly different descriptions can give different answers.

## Do embeddings pick up our prejudices?

They do, because they learn from what people write. In 2016, researchers Tolga Bolukbasi, Kai-Wei Chang, James Zou, Venkatesh Saligrama and Adam Kalai [showed](https://www.arxiv.org/abs/1607.06520) that word embeddings trained on Google News articles carried gender stereotypes. The title of their paper sums up the finding: "Man is to Computer Programmer as Woman is to Homemaker?" The same arithmetic that turned "king" into "queen" also reproduced lazy assumptions about jobs.

Their abstract warns that "the blind application of machine learning runs the risk of amplifying biases present in data". The authors proposed a way to reduce the gender bias while keeping the useful parts of the embeddings, and reported that it worked on their tests. Removing [bias](/glossary/bias) completely is harder, and it is still an active area of research.

The problem is not limited to words. In its CLIP write-up, OpenAI reports that when it tested the model with labels that included offensive categories such as "criminal" and "animal", it put about 32.3% of images of people aged 0 to 20 into those categories. Adding the label "child" brought that down to about 8.7%. The lesson is that the choice of words fed to these systems shapes what they do.

## Are embeddings private?

Not as much as they look. A list of 1,536 decimal numbers seems unreadable, so companies have sometimes treated embeddings as a safe, scrambled form of the original text. Research suggests that is a mistake.

In 2023, John X. Morris and colleagues [described a method](https://arxiv.org/abs/2310.06816v1) for "embedding inversion": rebuilding the original text from its embedding alone. Their system guesses some text, turns its guess into an embedding, compares it with the target and corrects itself, over and over. They report that it recovered 92% of short 32-token passages exactly (a [token](/glossary/token) is roughly a word or part of one). Tested on a set of clinical notes, it could recover personal details, including full names.

What that means for you: if a company stores embeddings of your messages, documents or medical records, that data deserves the same protection as the original text. It is a fair question to ask any service that offers to "index" your files. Our guide to [your data and AI chatbots](/live-with-it/your-data-and-ai-chatbots) covers the settings worth checking.
