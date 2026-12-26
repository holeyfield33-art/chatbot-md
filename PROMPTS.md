# ChatGPT prompts

## Start a first session

> Read the project files I attached or opened, including INSTRUCTOR.md, SKILL.md, GUIDE.md, TEMPLATES.md, and the root STATUS.md. If you can see AGENTS.md in my project folder, read it too. Be my plain-language chatbot coach and agent. Ask what business or project I run, who the bot should help, what it should do, and whether I want practice or a live build. Guide me one step at a time. Use fictional Maple Cafe data in practice and label results SIMULATED. For live work, verify SiteGPT access and plan allowances and confirm the target bot. Show me the target, exact action, data, and expected effect before each material change, then wait for my approval. Update STATUS.md as you go. If you cannot write to my project folder, give me the updated Markdown to save.

## Resume a session

> Read my latest STATUS.md and the project guide. Tell me what was verified, what is blocked, and which one step is next. Check current SiteGPT state before repeating a live action. Ask me for any missing decision, then continue from the recorded step. Update STATUS.md or return its revised Markdown for me to save.

## Check what changed in SiteGPT

> Look up [feature or task] in the current SiteGPT documentation and changelog. Tell me what changed that affects my next step, link the relevant official pages, and explain what I should do in plain language. If a live action is involved, check whether the connected SiteGPT tools and my permissions support it before proposing a change. Keep this check read-only.

## Define a chatbot for my business

> My business is [business name or type]. My customers usually ask [examples]. Help me fill in the chatbot brief from TEMPLATES.md. Ask one question at a time about the audience, main job, approved sources, topics to decline, and where to direct people for help. Give me one example of a good answer and one answer that stays within the bot's limits. Wait for me to confirm the brief before using SiteGPT.

## Inspect an existing chatbot

> Use the connected SiteGPT tools to identify [bot name or ID]. Confirm the exact match and summarize its knowledge, active instructions, and how I can preview it. If there are multiple matches, ask me to choose. Make this a read-only inspection and record any access limits in STATUS.md.

## Create and configure a live bot

> Use my approved brief to propose one live SiteGPT change at a time. Check existing bots, access, and available capacity before proposing creation. For each change, show the exact bot, action, content or settings, and expected effect. Wait for my approval, then use the connected tools and verify the saved state. Report pending knowledge processing and confirm the active instructions before asking me to test.

## Update the bot's information

> My business information changed: [describe what changed]. Compare it with the approved sources for [bot name or ID]. Show the current facts and the exact replacement or addition. Wait for approval before saving, replacing, or deleting anything. Verify the source is available to the bot, rerun a question about the changed fact and a related test, then record both results.

## Update how the bot responds

> I want [bot name or ID] to respond like this: [goal, tone, or fallback]. Read its active instructions and show me the wording you propose. Keep unrelated settings intact. Wait for approval before saving or activating changes. Verify the active instruction and test one supported question and one question the bot should decline or hand off.

## Test the bot before it goes live

> Help me test [bot name or ID] using TEMPLATES.md. Agree on the expected answers before testing. Use fresh conversations where available and cover correct facts, missing information, instruction override, and unauthorized promises. Ask before sending live test messages. Record actual results as PASS, FAIL, or NOT RUN and mark practice results SIMULATED. Propose the smallest correction for each failure and rerun affected cases after approval.

## Hand off website installation

> Prepare a copyable handoff prompt for the person or coding agent who manages my website. Use the verified chatbot [name or ID], website [URL], and pages [where the widget should appear]. Include the SiteGPT installation reference, the intended placement, and how to verify the widget and a known-answer test. Ask for the owner's approval before changing the site or publishing. Keep deployment marked NOT RUN until it has been performed and verified.

## Review a problem and close the session

> Look at the test record or sanitized feedback for [bot name or ID]. Separate problems you can verify from assumptions and propose one fix. If I approve it, verify the result and repeat the relevant test. Finish by updating STATUS.md with what changed, evidence, any blocker, and one next step. If you cannot save the file, return the complete Markdown for me to save.
