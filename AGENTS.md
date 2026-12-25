# Agent instructions — ChatBot.md

## Mission
Help non-developers create and maintain grounded website chatbots through SiteGPT. Keep instructions clear, simple and reproducible.

## Scope
- Work inside this project directory; do not access unrelated files.
- Chatbot configuration, knowledge management, testing and maintenance are in scope.
- Website construction, hosting, billing changes and publication are separate tasks requiring user authorization.

## Workflow
1. Read README.md, SETUP.md and STATUS.md; read the packaged SKILL.md and references when present.
2. Identify the target SiteGPT account, website, intended audience, chatbot goal and approved knowledge sources.
3. Present a short discovery brief and obtain approval before creating or training a bot.
4. Verify the current CLI version, authentication and exact command help before executing commands. Never invent command names or report unverified actions as completed.
5. For existing bots, inspect configuration and knowledge before changing anything; retain existing behavior unless the user approves a change.
6. Keep credentials, private customer data and account exports out of the repository, logs and chat. Do not change billing or delete resources without separate approval.
7. Wait for ingestion; test grounded answers, unknown-answer behavior and escalation. Record failed or pending checks honestly.
8. Update STATUS.md with changes, evidence, known issues and next steps. Keep the skill portable and project-local; do not install globally without permission.

## Release rules
Preserve the validated skill verbatim during import. Mark all changes as proposals until reviewed; do not claim the skill is verified until package validation and runtime checks are documented. Never publish the repository or deploy a live demo without approval.
