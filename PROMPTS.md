# ChatGPT prompts

Use these prompts after attaching the project files in [SETUP.md](SETUP.md). For any live action, ChatGPT must read SKILL.md and follow its live action gates. Reply with the exact approval token it shows only after checking the proposed change. A generic “yes” is not approval. Mark mock/practice evidence SIMULATED and live actions/tests NOT RUN in every copyable status or test record.

## Start a first session

> Confirm you can read SETUP.md, AGENTS.md, INSTRUCTOR.md, SKILL.md, GUIDE.md, TEMPLATES.md, and my latest STATUS.md. If any are missing, tell me which ones and keep live work on hold. Ask my goal, audience, and whether I want practice or live. Follow SKILL.md one step at a time, including its current-documentation check, exact approval token, readback, and status updates. Keep practice fictional and mark live actions NOT RUN.

## Create one demo bot

> Read the project instructions and use my authorized SiteGPT connection for a read-only check. Verify the account's creation permission and available capacity and check for an existing Harbor Books Demo bot. If I can create one, propose a bot named Harbor Books Demo with the description “Fictional bookstore chatbot for the ChatBot.md Desktop demo.” Show the skill's exact approval block and wait for my matching reply. Then create it once, read it back in the chatbot list, and record the result. If you cannot verify capacity or permission, mark live creation NOT RUN. Keep this session to creation and readback.

## Resume a session

> Read SKILL.md, my latest STATUS.md and the guide. Summarize what was verified, what is blocked and one next step. Recheck current SiteGPT state before any live action. Do not reuse old approvals. Follow the skill's approval and readback gates; update STATUS.md or return the updated Markdown.

## Check what changed in SiteGPT

> Look up [feature or task] in the current official SiteGPT documentation and changelog. Explain what affects my next step and link the relevant pages. Check available tools and permissions if relevant. Keep this check read-only.

## Define a chatbot for my business

> My business is [business name or type]. Customers ask [examples]. Help me fill in the chatbot brief from TEMPLATES.md. Ask about audience, purpose, approved sources, boundaries and fallback one question at a time. Show one good answer and one boundary example. Wait for me to confirm the brief; do not make live changes.

## Inspect an existing chatbot

> Use the connected SiteGPT tools to identify [bot name or ID]. Verify the exact match and summarize its knowledge, active instructions and preview options. If there are multiple matches, ask me to choose. Keep this read-only; record any access limits in STATUS.md.

## Create and configure a live bot

> Read SKILL.md. Use my approved brief. Check access, limits, existing bots and current state. Propose one supported action in the skill's APPROVAL REQUIRED block. Stop until I reply with its exact approval token. Execute once, reread the result and show the actual state. Wait for knowledge processing and verify active instructions before testing. Record each result.

## Update the bot's information

> Read SKILL.md. My business information changed: [describe change]. Verify [bot name or ID] and compare current approved sources with the new fact. Show the exact addition or replacement in the skill's approval block; preserve unrelated facts. Wait for my matching approval token. Reread the saved source and verify processing. Propose a changed-fact test and a related regression test for separate approval, then record both actual results.

## Update how the bot responds

> Read SKILL.md. I want [bot name or ID] to respond like this: [goal, tone, or fallback]. Verify its active instructions and show the exact proposed wording in the skill's approval block. Keep unrelated settings intact. Wait for the matching approval token before saving or activating each change. Read back the active instruction. Propose one supported and one boundary question for approved live testing; record results.

## Test the bot before it goes live

> Read SKILL.md and TEMPLATES.md. Verify [bot name or ID] and agree on expected answers. Show the exact questions in the skill's approval block and wait for my matching token before sending live test messages. Use fresh conversations where available. Record actual results as PASS, FAIL or NOT RUN; practice is SIMULATED. Propose the smallest correction and new tests for each failure, with fresh approval.

## Hand off website installation

> Prepare a copyable handoff prompt for my website manager using verified chatbot [name or ID], website [URL] and pages [placement]. Include the official SiteGPT installation reference and how to verify the widget. Do not change or publish the site; the owner must approve installation separately. Mark deployment NOT RUN until performed and verified.

## Review a problem and close the session

> Read SKILL.md. Review test results or sanitized feedback for [bot name or ID]. Separate verified issues from assumptions; propose one fix in the skill's approval block. Wait for my matching approval token before any live action. Reread the changed resource and propose relevant tests for approval. Update STATUS.md with the evidence, blocker and next step, or return the full Markdown for me to save.
