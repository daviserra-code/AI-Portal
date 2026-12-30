---
title: "How can AI help with spreadsheets, formulas and charts?"
dek: "Excel and Google Sheets now have AI assistants built in, and any chatbot can write a formula on request. They save real time, and they also make mistakes that look exactly like correct answers."
pillar: use
format: Explainer
author: davide-serra
datePublished: "2026-12-30"
status: approved
approvedBy: davide-serra
madeWith: ai-assisted
image: /illustrations/ai-with-spreadsheets.svg
imageAlt: "A blue spreadsheet grid with one yellow cell holding a tick, next to a white card showing a bar chart with a lilac speech bubble above it."
metaTitle: "Using AI with spreadsheets: formulas, tidy data, charts"
metaDescription: "How to use Copilot in Excel, Gemini in Sheets or a chatbot to write formulas, clean data and build charts, with example prompts, checks and privacy tips."
shortAnswer: "AI can write spreadsheet formulas, explain ones you inherited, tidy messy data and suggest charts, either through assistants built into Excel and Google Sheets or by asking any chatbot. Both Microsoft and Google warn that the results can be wrong, and research shows AI formulas can look right while giving the wrong answer. Test every formula on a few rows you can check by hand, and remove personal or confidential data before you upload a file."
sources:
  - title: "Microsoft Support: Get started with Copilot in Excel"
    url: "https://support.microsoft.com/en-US/copilot-excel"
  - title: "Microsoft Support: COPILOT function (discontinuation notice)"
    url: "https://support.microsoft.com/en-us/excel/copilot-function"
  - title: "Microsoft 365 Insider blog: Bring AI to your formulas with the COPILOT function in Excel (August 2025, updated August 2026)"
    url: "https://techcommunity.microsoft.com/blog/Microsoft365InsiderBlog/bring-ai-to-your-formulas-with-the-copilot-function-in-excel/4443487"
  - title: "Google Docs Editors Help: Collaborate with Gemini in Google Sheets"
    url: "https://support.google.com/docs/answer/14356410?hl=en"
  - title: "Google Docs Editors Help: Use the AI function in Google Sheets"
    url: "https://support.google.com/docs/answer/15877199?hl=en"
  - title: "Simon Thorne, EuSpRIG 2023 (arXiv): Experimenting with ChatGPT for spreadsheet formula generation, evidence of risk in AI generated spreadsheets"
    url: "https://arxiv.org/pdf/2309.00095"
  - title: "OpenAI Help Center: File uploads FAQ"
    url: "https://help.openai.com/en/articles/8555545-file-uploads-faq"
---

Spreadsheets are one of the places where AI saves the most time for ordinary people. You can describe what you want in plain words, such as "add up the invoices from March that are still unpaid", and get back a working formula. You can ask what a long formula someone else wrote actually does. You can hand over a messy list and ask for it to be tidied.

The catch is that a wrong formula looks just like a right one. It returns a number, the number looks plausible, and nothing turns red. So the useful habit is simple: let the AI draft, and check the result yourself on data you understand.

## What AI tools are built into Excel and Google Sheets?

Both big spreadsheet programs now have an assistant in a side panel, a bit like a [chatbot](/glossary/chatbot) that can see your sheet.

**Copilot in Excel.** Microsoft's [getting-started page](https://support.microsoft.com/en-US/copilot-excel) says it can "perform calculations and apply formulas across multiple sheets", summarise data, and create and edit charts and PivotTables "with editable links to source data". It can also sort, filter, add conditional formatting and look things up on the web "with citations to the sources used". Microsoft notes it "might not be included with your Microsoft 365 subscription", depending on your plan and your organisation's settings. One detail matters for checking: Microsoft says changes "are already applied to your workbook", so you review and undo afterwards rather than approving each edit.

**Gemini in Google Sheets.** Google's [help page](https://support.google.com/docs/answer/14356410?hl=en) lists creating tables, creating formulas, data analysis and insights, and building charts and graphs. It needs "an eligible Google Workspace or Google AI plan". Google also has an `AI` function you type into a cell, written as `AI("prompt", range)`, which according to its [help page](https://support.google.com/docs/answer/15877199?hl=en) can summarise, categorise, analyse sentiment and generate text. Google says its responses are limited to text and that it "doesn't have access to your entire spreadsheet", only the cells you point it at.

Microsoft had a similar in-cell function called `COPILOT`, but its [support page](https://support.microsoft.com/en-us/excel/copilot-function) says it stopped being available on 14 September 2026. It was only ever a preview. Old results stay in the cells as saved values, but if a cell recalculates it now shows a `#NAME?` error. Microsoft points people to the Copilot side panel instead. If you open an older workbook full of those errors, that is why.

## Can I just ask a chatbot for a formula?

Yes, and for many people this is the easiest route because it costs nothing extra. ChatGPT, Claude, Gemini or Copilot can all write Excel or Sheets formulas from a description. The trick is to describe your sheet as precisely as you would to a colleague over the phone, because the chatbot cannot see it.

> I use Excel in English. Column A has dates, column B has customer names, column C has amounts in euros, and column D says "Paid" or "Unpaid". Data runs from row 2 to row 500. Write one formula that totals the unpaid amounts for March 2026. Explain each part in plain words.

Saying which program and which language version you use helps, because function names and separators can differ. Asking for an explanation helps even more: if the explanation does not match what you wanted, the formula is probably wrong too.

Chatbots are also good at the reverse job:

> Explain what this formula does, step by step, as if I had never seen these functions: PASTE FORMULA

That is useful for inherited spreadsheets at work, or a budget template you downloaded. Our guide to [writing a good prompt](/use/how-to-write-a-good-prompt) has more on giving context.

## How does AI help clean up messy data?

Most spreadsheet pain is not maths. It is a list where names are in one column and in "Surname, First name" order in another, dates are typed three different ways, and someone has merged cells for decoration.

Analysts call the goal "tidy data": one row per record, one column per piece of information, one kind of value per column, and no merged cells or totals mixed into the list. AI is good at getting you there. Useful prompts:

> This column has full names written as "Surname, First name". Give me formulas to split it into two columns, First name and Surname.

> Dates in column A are typed in different ways, like 03/04/26, 3 April 2026 and 2026-04-03. They are all European day-month order. How do I turn them into real dates Excel can sort?

> Look at this table and tell me what would stop it being easy to sort and filter, such as merged cells, blank rows or mixed units. Do not change anything yet.

The last prompt is worth using before any big clean-up with a built-in assistant, especially since Copilot applies edits straight away. Work on a copy of the file.

## Can AI make charts for me?

Both built-in assistants can create charts, and a chatbot can tell you which chart fits your question and how to make it. A good prompt says what you want the reader to see, not just "make a chart":

> I want to show how our monthly electricity cost changed over two years and whether winter months are higher. What kind of chart should I use, and how do I make it in Google Sheets?

Then check the chart against the numbers. Look at which rows and columns it uses, whether the axis starts at zero when it should, and whether a missing month has quietly been skipped.

## How do I check what the AI gave me?

Treat every AI formula as a draft until it passes three tests:

- **The hand check.** Pick three or four rows and work out the answer yourself, with a calculator if needed. Include an awkward case: a blank cell, a zero, the last row.
- **The range check.** Click into the formula and see which cells it covers. A range that stops at row 100 when your data runs to row 500 is a classic error.
- **The total check.** If you know roughly what the answer should be, compare. A grand total that is ten times too big usually means something was counted twice.

There is research behind this caution. In a 2023 paper for the European Spreadsheet Risks Interest Group, [Simon Thorne](https://arxiv.org/pdf/2309.00095) of Cardiff Metropolitan University tested ChatGPT running GPT-4 on spreadsheet problems. When the task was fully spelled out, it gave "consistently correct code". When it had to fill in gaps, it went wrong: on a classic costing exercise, its formula left out the working hours and the wage rate and had missing brackets. Thorne warns that because such errors look plausible they can be "difficult to verify", and calls AI-written formulas "a new front in spreadsheet risks". It was one small study of an older model, and he says himself that a much larger study is needed, but the lesson about vague instructions still applies. Our explainer on [why AI makes things up](/understand/why-ai-makes-things-up) covers the wider problem of [hallucination](/glossary/hallucination).

The companies say the same. Google's help pages warn that "Gemini features may suggest inaccurate or inappropriate information" and say not to rely on them for "medical, legal, financial or other professional advice". When Microsoft launched its `COPILOT` function, its [announcement](https://techcommunity.microsoft.com/blog/Microsoft365InsiderBlog/bring-ai-to-your-formulas-with-the-copilot-function-in-excel/4443487) said the output "should be reviewed and validated for accuracy, especially for critical business decisions or reports". It also said Microsoft was working on guidance for tasks "not suitable" for AI, giving adding up values as an example best left to ordinary formulas.

That last point is the practical rule. Use AI to write the formula, but let the spreadsheet do the arithmetic. A formula gives the same answer every time and you can inspect it. An AI that reads your numbers and tells you the total can get it wrong, and you cannot see how.

## Is it safe to upload my spreadsheet?

Spreadsheets often hold more personal data than people realise: customer names and addresses, staff salaries, bank details, a family member's medical costs. Before you upload a file or paste a table into a chatbot, ask whether it needs the real data at all. Often it does not. You can:

- describe the columns instead of sharing them, as in the formula prompt above,
- share a few made-up rows that have the same layout,
- delete or replace names, account numbers and contact details before uploading.

Check what happens to the file. OpenAI's [file uploads FAQ](https://help.openai.com/en/articles/8555545-file-uploads-faq) says that on services for individuals it "may use content submitted" to improve its models, and that this can include uploaded files. It says business offerings are excluded. Uploaded files stay in your account for as long as the chat they belong to. Our guide to [your data and AI chatbots](/live-with-it/your-data-and-ai-chatbots) shows where to switch training off on the main chatbots.

Assistants built into work software follow your organisation's rules, so for a work file, the IT department's policy comes first. Microsoft said data sent through its `COPILOT` function was "never used to train or improve the AI models". Google adds a warning for shared files: if a spreadsheet is shared with people outside your organisation, content that Gemini adds may be visible to them.

If you run a small business, our guide to [AI for small business](/use/ai-for-small-business) covers customer data in more detail. For a household budget, the simplest rule is the safest: the AI needs your column headings, not your bank statement.
