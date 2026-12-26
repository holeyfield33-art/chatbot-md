# ChatBot.md

**Technical preview · v0.3.2 candidate**

Use ChatGPT Desktop to create and test a SiteGPT chatbot through conversation. Describe what customers ask, review the agent's proposed changes, and verify the bot's answers.

ChatBot.md is a free educational guide. ChatGPT is the operating interface. SiteGPT runs the chatbot and has its own plans, permissions, and charges. Live creation through the integration requires an eligible SiteGPT Growth-or-higher plan on your own account. Practice mode uses fictional examples and works with ChatGPT alone. [ChatGPT pricing](https://chatgpt.com/pricing) · [SiteGPT pricing](https://sitegpt.ai/pricing) · [SiteGPT eligibility](https://sitegpt.ai/docs/developers/authentication#which-plan-applies)

[Get started](SETUP.md) · [Copy a prompt](PROMPTS.md) · [Read the beginner guide](chatbot-md/references/GUIDE.md)

## Demo

### Historical Maple Cafe proof of concept

Recorded December 25, 2026 using the signed-in SiteGPT browser dashboard and ChatGPT 6.2 Sol High. It shows a price update and two answers on the fictional Maple Cafe bot. Around **1:45**, the operator replies “Yes.” This predates the current requirement to reply with the exact approval reference. Follow the connected setup and current approval rules for your own bot. [Setup](SETUP.md) · [Live approval rules](chatbot-md/SKILL.md#live-action-gates)

[![SiteGPT dashboard alongside ChatGPT showing the Maple Cafe test results](chatbot-md/references/media/maple-cafe-demo-preview.jpg)](chatbot-md/references/media/maple-cafe-demo.mp4)

[Watch the Maple Cafe demo (3:27, MP4)](chatbot-md/references/media/maple-cafe-demo.mp4) · [Try an update prompt](PROMPTS.md#update-the-bots-information)

### Setup walkthrough

Follow the written walkthrough to connect the project and prepare a creation demo. [Setup and recording steps](SETUP.md#capture-the-setup-and-creation-demo) · [Create one demo bot](PROMPTS.md#create-one-demo-bot)

## Get started

1. **Get the files.** On GitHub, select **Code → Download ZIP** and extract the folder, or clone the repository if you already use Git.
2. **Open the entire folder in ChatGPT Desktop.** Select the **Codex** view and follow the [setup guide](SETUP.md#1-get-the-project-files-into-chatgpt).
3. **Choose practice or live.** For live work, use the Windows local token connection or the browser-approved plugin and run the read-only check before requesting a change. [Connect and verify SiteGPT](SETUP.md#2-connect-sitegpt-for-live-work)
4. **Start with one task.** Paste the [first-session prompt](PROMPTS.md#start-a-first-session) to build a new bot, or use the [read-only inspection prompt](PROMPTS.md#inspect-an-existing-chatbot) to review one you already have.

## What you can do

- **Define and build.** Turn common customer questions into a chatbot brief, then create a new bot or choose an existing one.
- **Add knowledge and set boundaries.** Review the approved material, decide how the bot should respond, and verify the active instructions.
- **Verify and resume.** Check known answers, missing information, and requests the bot should decline or hand off. Save the evidence in [STATUS.md](STATUS.md) so you and your agent can resume from the last verified step.

## Where to find things

| File | When to use it |
| --- | --- |
| [SETUP.md](SETUP.md) | Connect ChatGPT with SiteGPT and verify access. |
| [PROMPTS.md](PROMPTS.md) | Copy a prompt to start, resume, test, or maintain your bot. |
| [Beginner guide](chatbot-md/references/GUIDE.md) | Follow the illustrated lessons from planning through maintenance. |
| [Templates](chatbot-md/references/TEMPLATES.md) | Fill in your bot brief, draft instructions, and record test results. |
| [STATUS.md](STATUS.md) | Track approvals, actual results, and what to do next. |
| [Agent rules](AGENTS.md), [instructor](INSTRUCTOR.md), and [skill](chatbot-md/SKILL.md) | Give your agent its instructions for guiding the workflow and checking current SiteGPT documentation. |
| [Development workflow](SDLC.md) and [release notes](RELEASE-NOTES.md) | Review the process and the evidence behind this candidate. |

Website installation, hosting, and ongoing website work are separate. Reuse terms are pending owner review.
