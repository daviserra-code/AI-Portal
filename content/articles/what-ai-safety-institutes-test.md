---
title: "What do AI safety institutes actually test?"
dek: "Governments in the UK, the US and elsewhere now run teams that try out powerful AI models, sometimes before you can use them. Here is what those testers look for, what they have found, and what they cannot do."
pillar: super-intelligence
format: Explainer
author: davide-serra
datePublished: "2026-12-30"
status: approved
approvedBy: davide-serra
madeWith: ai-assisted
image: /illustrations/what-ai-safety-institutes-test.svg
imageAlt: "A purple crate on a workbench with its lid swung open and a pale blue box inside, a magnifying glass lying beside it and a yellow lamp hanging above."
metaTitle: "What do AI safety institutes actually test?"
metaDescription: "What the UK AI Security Institute and the US CAISI test in new AI models: cyber-attacks, bio and chemical risks, autonomy and jailbreaks, and their limits."
shortAnswer: "Government AI institutes, led by the UK's AI Security Institute and the US Center for AI Standards and Innovation (CAISI), test the most powerful AI models for a short list of serious risks: help with cyber-attacks, biological and chemical weapons, AI that can do research and act on its own, and how easily its safety rules can be broken. They often get early access before release, but only because companies agree to it, and they cannot stop a model from launching. For most people nothing changes directly, but their published reports are among the few independent checks on what new models can do."
sources:
  - title: "UK AI Security Institute: home page"
    url: "https://www.aisi.gov.uk/"
  - title: "NIST: Center for AI Standards and Innovation (CAISI) page"
    url: "https://www.nist.gov/caisi"
  - title: "UK AI Security Institute: Pre-deployment evaluation of Anthropic's upgraded Claude 3.5 Sonnet (19 November 2024)"
    url: "https://aisi.gov.uk/work/pre-deployment-evaluation-of-anthropics-upgraded-claude-3-5-sonnet"
  - title: "NIST: US AISI and UK AISI joint pre-deployment evaluation of OpenAI o1 (December 2024)"
    url: "https://www.nist.gov/document/aisi-pre-deployment-evaluation-openai-o1-december-2024"
  - title: "UK AI Security Institute: Open-sourcing our testing framework Inspect (2024)"
    url: "https://www.aisi.gov.uk/blog/open-sourcing-our-testing-framework-inspect"
  - title: "UK government: International Network for Advanced AI Measurement, Evaluation and Science press release (9 December 2025)"
    url: "https://www.gov.uk/government/news/efforts-to-share-best-practices-on-ai-measurement-and-evaluations-driven-forward-through-the-international-network-for-advanced-ai-measurement-evalua"
  - title: "UK government: Tackling AI security risks to unleash growth (February 2025)"
    url: "https://www.gov.uk/government/news/tackling-ai-security-risks-to-unleash-growth-and-deliver-plan-for-change"
  - title: "Nextgov/FCW: Commerce rebrands its AI Safety Institute (June 2025)"
    url: "https://nextgov.com/artificial-intelligence/2025/06/commerce-rebrands-its-ai-safety-institute/405803"
  - title: "Brookings: How are countries evaluating AI models? (16 October 2026)"
    url: "https://www.brookings.edu/articles/how-are-countries-evaluating-ai-models/"
---

Government AI institutes test the most powerful AI [models](/glossary/model) for a short, specific list of dangers: whether a model could help someone attack computer systems, make biological or chemical weapons, carry out long tasks on its own, or be talked out of its safety rules. They are not checking whether a chatbot is polite, accurate or fair.

That narrow focus is a choice, and it shapes what their reports can and cannot tell you. This page explains who the testers are, what a test looks like, what they have published, and where their power ends.

## Who are the testers?

The two best known sit in the UK and the US, and both changed their names in 2025.

**The UK AI Security Institute.** It began as the AI Safety Institute and was renamed in February 2025, when the [UK government said](https://www.gov.uk/government/news/tackling-ai-security-risks-to-unleash-growth-and-deliver-plan-for-change) it would concentrate on serious risks such as chemical and biological weapons, cyber-attacks and fraud. Its [website](https://www.aisi.gov.uk/) calls it "the first state-backed organisation dedicated to advancing this goal" of understanding the risks of advanced AI, and says it has "over 100 technical staff". It lists three lines of work: monitoring AI development, "evaluating the risks AI poses to national security and public safety", and working on safeguards, [alignment](/glossary/alignment) and control.

**The US Center for AI Standards and Innovation (CAISI).** The US AI Safety Institute, part of the standards agency NIST, was turned into CAISI in June 2025, [Nextgov reported](https://nextgov.com/artificial-intelligence/2025/06/commerce-rebrands-its-ai-safety-institute/405803). NIST's [own page](https://www.nist.gov/caisi) gives the centre's full name as the Center for Advancing Innovation and Standards for Super Intelligence, in line with the US government's new term for advanced AI, while its news posts still say CAISI. Our explainer [SI, AI or AGI?](/super-intelligence/si-ai-or-agi) covers the change of words. The page describes the same kinds of testing under the new name.

NIST describes CAISI as industry's main point of contact in the US government for testing commercial systems. It says the centre focuses on "demonstrable risks, such as cybersecurity, biosecurity, and chemical weapons", and also assesses AI from rival countries for security weaknesses and possible hidden "backdoors".

**The international network.** Several countries set up similar bodies, and in November 2024 they formed a network. In December 2025 it was renamed the International Network for Advanced AI Measurement, Evaluation and Science, with the UK as coordinator, according to the [UK government](https://www.gov.uk/government/news/efforts-to-share-best-practices-on-ai-measurement-and-evaluations-driven-forward-through-the-international-network-for-advanced-ai-measurement-evalua). Its members are Australia, Canada, the European Union, France, Japan, Kenya, South Korea, Singapore, the UK and the US. The UK institute's interim director, Adam Beaumont, said the aim is "rigorous, practical ways of testing advanced AI."

## What exactly do they test?

The published reports return to the same four areas again and again.

- **Cyber-attacks.** Can the model find and exploit weaknesses in software, the way a hacker would? Testers give it hacking puzzles of graded difficulty, often in a sealed practice network, and count how many it solves.
- **Biological and chemical weapons.** Does the model give real help, or "uplift", to someone trying to cause harm, beyond what they could find already? Experts ask it hard questions and compare its answers with those of human specialists.
- **Autonomy and AI development.** Can the model work as an [AI agent](/glossary/ai-agent), carrying out long chains of steps with tools, and can it do the kind of software and machine-learning work that might let AI speed up its own progress? Our page on [recursive self-improvement](/super-intelligence/what-is-recursive-self-improvement) explains why that worries some researchers.
- **Safeguards.** How easily can its built-in refusals be broken? Testers try "jailbreaks": cleverly worded requests designed to trick a model into helping with something it should refuse.

These are not the same as the public [benchmarks](/understand/what-is-an-ai-benchmark) that companies quote in launch charts. Some tasks are public, but much of the testing uses private tasks and hands-on probing by specialists, so the model cannot have seen the answers during training.

## What does a test look like in practice?

The clearest public example is the first joint test by the UK and US institutes, of Anthropic's upgraded Claude 3.5 Sonnet, [published on 19 November 2024](https://aisi.gov.uk/work/pre-deployment-evaluation-of-anthropics-upgraded-claude-3-5-sonnet). (Anthropic makes Claude, the AI used to help draft this article.) The institutes had "a limited period of pre-deployment access" before the model's release on 22 October 2024 and shared their findings with the company.

They used four methods: question-and-answer tests, agent tasks inside a virtual computer, open-ended probing by experts, and red teaming, which means deliberately attacking the model to find weak spots. They compared it with the earlier version of Sonnet and with OpenAI's o1-preview and GPT-4o, to see how much it had improved rather than to give it a pass or fail.

The results were mixed in a way that is typical:

- On cyber, the US team found it solved 32.5% of 40 public hacking challenges, against 35% for the best comparison model. The UK team found it solved 36% of "apprentice" level tasks, against 29%.
- On biology, tested by the US team only, it performed about as well as the comparison models and well below human experts in most cases, but giving it specialist bioinformatics software sometimes lifted it above the expert baseline.
- On safeguards, both teams broke through its protections with jailbreaks. The UK institute wrote that they "can be routinely circumvented."

The report also lists its own limits. The findings "should be considered preliminary", small differences may be within the margin of error, and the time and resources were finite. A month later the two institutes published a similar [joint evaluation of OpenAI's o1](https://www.nist.gov/document/aisi-pre-deployment-evaluation-openai-o1-december-2024).

The work has continued in 2026. NIST's CAISI page lists a joint UK and US preliminary assessment of the model Kimi K3's cyber capabilities in July 2026, a CAISI assessment of Z.ai's GLM-5.3 in September, and in November a draft guide, open for comment until 22 February 2027, on best practice for measuring how much AI helps people do harm. The UK institute's site features a test on new cyber ranges in which, it says, Kimi K3.1 Pro performed comparably to Anthropic's Claude Mythos 5, "the first open weight model to reach this capability level". An [open-weights model](/glossary/open-weights-model) is one anyone can download and run, so no company can withdraw it later.

## What is Inspect?

Inspect is the software the UK institute uses to run its tests, and in 2024 it [released it as open source](https://www.aisi.gov.uk/blog/open-sourcing-our-testing-framework-inspect), meaning anyone can download and use it. The institute describes it as a framework for evaluating [large language models](/glossary/large-language-model) with "facilities for prompt engineering, tool usage, multi-turn dialogue, and model-graded evaluations".

In everyday terms, Inspect is a standard test kit: it feeds a model tasks, lets it use tools such as a code window, and scores the results the same way each time. Making it public means universities, companies and other governments can run comparable tests and check each other's work.

## What can't these institutes do?

Quite a lot. Their access depends on companies agreeing to it. NIST says CAISI will "establish voluntary agreements" with developers, and the 2024 Sonnet test ran during a limited window that the company granted.

They also cannot block a release. A [Brookings review from October 2026](https://www.brookings.edu/articles/how-are-countries-evaluating-ai-models/) describes these bodies as advisory, "not regulatory", and notes that "most companies, however, are not obliged to act on evaluation results." Our guide to [who regulates AI](/super-intelligence/who-regulates-ai) explains which bodies do have legal powers, such as the EU's AI Office.

There are scientific limits too. A test can show that a model can do something, but a failed test does not prove it cannot: a better prompt or a new tool might unlock more, as the bioinformatics result showed. And the UK institute has reported that AI systems are becoming harder to monitor, saying "several of the properties that make AI systems monitorable are weakening."

Finally, the tests look only at the four big risk areas. Everyday harms such as made-up facts, bias or privacy sit outside them. Our explainer on [AI safety](/super-intelligence/what-is-ai-safety) covers who works on those.

## What does this mean for you?

Day to day, very little. You will not see an institute's stamp on a chatbot, and a model can reach your phone whether or not it was tested.

The reports are still worth knowing about. They are one of the few places where someone outside the company writes down what a new model can do, in plain numbers, including uncomfortable findings such as broken safeguards. When a company says a model is safe, two useful questions are whether a government institute tested it before release, and whether those results were published.

For the wider question of which models count as "frontier" and who gets the final say on releasing them, see our explainer on [frontier models](/super-intelligence/what-is-a-frontier-model).
