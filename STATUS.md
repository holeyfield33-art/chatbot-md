# Status

## 2026-12-25 — Beginner guide revision

- Revised all nine guide sections with concrete steps, Maple Cafe examples, completion checks, and product documentation links.
- Verified nine section headings, ten local link occurrences, and eight external documentation URLs. Each external URL returned HTTP 200.
- The review patch covered text only. See Guide screenshots below for capture and layout results.

## 2026-12-25 — Repository preparation and skill import

- Step 1: Create a clean dedicated project folder. COMPLETE.
- Step 2: Add project documents (AGENTS.md, setup instructions, status; retain existing SDLC documentation if supplied). COMPLETE.
- Step 3: Import the supplied skill and teaching materials. COMPLETE locally: SKILL.md, GUIDE.md, TEMPLATES.md, INSTRUCTOR.md and SDLC.md match the supplied bytes. The original AGENTS.md text is retained and supplemented by project rules.
- Step 4: Validate package structure. PASS: official quick_validate.py returned "Skill is valid!" (exit 0). The guide and templates are under chatbot-md/references/. Live chatbot tests and independent learner usability checks were not rerun.
- Step 5: Push to GitHub and verify the remote. Private repository created; imported files published to main; remote content verification recorded in the import handoff.
- Step 6: Public release and real website demo. HOLD pending approval and live verification.

The earlier package reportedly included agents/openai.yaml; it was not supplied in this import. No replacement metadata was fabricated.

The supplied TEMPLATES.md contains the original brief, fictional example, tests and checklist; maintenance prompts are documented separately in SETUP.md. Website creation/hosting is a separate workflow.

## Guide screenshots

- Plan: Apply the checked guide revision, capture the nine requested views where accessible, inspect crops for private data, and verify relative images in desktop and narrow layouts. Keep SiteGPT changes unsaved and all repository changes local.
- The revised guide was absent from the clean checkout. The review patch passed `git apply --check` and was applied locally.
- Added seven captioned PNGs under `chatbot-md/references/images/guide/` for Define, Create, Add knowledge, Configure, Test, Deploy and Finish. Updated the Dashboard control to **Open Chat** as shown in Skill Demo. Neither ChatGPT draft was sent. The snippet was cleared without saving. No live test or deployment was performed.
- Inspected all seven PNGs at full size for private data. The crops exclude account details, conversations and embed code.
- Verified the rendered Markdown in an offline Edge preview at 1280 px and 375 px. All seven relative paths loaded in the correct sections with captions below, no horizontal overflow and intact numbered steps. The wide Create image has small text at 375 px, so the caption names the button.
- The first `git diff --check` flagged carriage returns in the guide. Normalized the guide to LF and reran the check successfully.

### Blocked captures

- **Start here** — The ChatBot.md project had no Sources. Edge blocked the three-file upload because the ChatGPT extension lacked “Allow access to file URLs.” Computer Use then stopped on a disallowed active browser URL. Omitted `start-here.png` and its reference.
- **Operate** — Skill Demo’s Chat History showed “It’s quiet in here...” with no conversations or review controls, even after reload. Omitted `operate.png` and its reference. No conversation was created.
