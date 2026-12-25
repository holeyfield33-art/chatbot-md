# Setup and maintenance

## Requirements

- An AI agent capable of reading project files; live operation requires authorized SiteGPT tools. A terminal is optional.
- For live mode only: a SiteGPT account with the necessary permissions and plan.
- A website or approved knowledge documents (or the fictional Maple Cafe example in practice mode).
- The project-local [skill](chatbot-md/SKILL.md), [guide](chatbot-md/references/GUIDE.md), [templates](chatbot-md/references/TEMPLATES.md), and [instructor instructions](INSTRUCTOR.md).

## Set up a new chatbot

Copy this prompt into your agent:

> Read AGENTS.md, INSTRUCTOR.md, chatbot-md/SKILL.md, and the references under chatbot-md/references/. Ask whether I want practice mode or a live guided build. Help me create a SiteGPT chatbot for [website URL]. Ask me about my business, audience, chatbot goal, tone, human handoff and approved sources. In live mode, check SiteGPT access and plan allowances. Use connected tools if available, show me each planned material change, and wait for my approval before making it. In practice mode, simulate the workflow only. Configure the chatbot, wait for knowledge ingestion, test its answers against approved sources and report the dashboard link and any unresolved checks.

Do not enter API keys into chat or commit them. Use the provider's supported secure sign-in. If a plan or billing change is required, pause for the owner.

## Run an existing chatbot

> Identify my existing chatbot by name or ID. Inspect its current settings and knowledge, then explain how to run and test it without creating a duplicate. Do not change anything without my approval.

## Update the knowledge bundle

> Review the approved sources and the chatbot's existing knowledge. Create a proposed change list with source URLs or file names, intended updates and removals. Ask for approval before ingestion or deletion. Check ingestion status and test changed answers afterward.

## Update chatbot behavior

> Review the current instructions, persona, starters and followups. Propose changes based on my desired goal and tone. Preserve unrelated settings. Make only approved changes and test before handoff.

## Maintain and troubleshoot

> Inspect the chatbot's status and recent failures. Verify authentication, knowledge ingestion and current settings. Report what works, what does not, and the smallest proposed fix. Avoid retrying successful mutations or creating duplicate chatbots. Re-test after approved fixes.

## Verify before release

- Confirm the correct account and chatbot ID.
- Confirm ingestion has completed or report pending/failed sources.
- Test business-specific questions, unsupported questions and escalation.
- Record actual outcomes and unresolved issues.
- Treat website embedding and Vercel deployment as separate approved workflows.
