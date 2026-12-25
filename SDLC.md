# Software Development Life Cycle (SDLC)

## 1. Planning
Define the problem, intended users, scope, constraints, and first deliverable. Agree on measurable acceptance criteria.

## 2. Design
Choose the simplest viable architecture and tools. Identify dependencies, security needs, and major risks.

## 3. Implementation
Build in small milestones. Log changes, assumptions, and failed attempts in STATUS.md.

## 4. Verification
Run relevant tests and check each acceptance criterion. Record actual evidence and unresolved defects.

## 5. Release
Confirm readiness, document setup and known limitations, and obtain approval when required.

## 6. Maintenance
Track defects, updates, and feedback. Repeat the relevant stages for each change.

## Planning Record
- Problem: Non-developers need a simple way to learn how to create and operate SiteGPT chatbots through a frontier AI platform.
- Intended users: People without software development experience.
- Delivery format (approved): Hybrid AI instructor plus reusable guides, templates, and exercises.
- Initial platform: ChatGPT with SiteGPT integration; live access and practical limits require verification.
- First deliverable: A guided, plain-language walkthrough that takes a learner from an idea to a working, tested SiteGPT chatbot.
- In scope: Define chatbot purpose, create it, add approved knowledge, configure instructions, test responses, and explain ongoing operation.
- Out of scope: Building a replacement for SiteGPT or requiring learners to write code.
- Acceptance criteria: A non-developer can complete the walkthrough, create a chatbot, test it with known and unknown questions, and explain how to update it.
- Constraints: Plain language; no coding required for learners. No additional spending or public deployment without approval. Live access and plan allowances must be verified before live work.

## Initial Milestones
1. Define the instructor behavior and learner workflow.
2. Prepare beginner lessons and chatbot templates.
3. Guide a learner through creating, configuring, and testing a sample chatbot.
4. Verify the workflow, including unknown questions, access restrictions, and operating instructions.
5. Package the validated instructor and supporting materials.

Planning approved. Local materials may be implemented; live chatbot operations are subject to access, applicable limits, and explicit learner confirmation.

## Design Record
- Architecture: AI instructor operating through ChatGPT, reusable Markdown lessons/templates, and the existing SiteGPT integration.
- Teaching loop: Explain, demonstrate, build, test, review.
- Modes: Practice (no live changes) and live guided build (confirm the target and each material change).
- Risks: inaccurate answers, sensitive source data, wrong chatbot selection, access/plan limits, and premature publication.
- Controls: approved source material, clear bot identity, explicit confirmation, known-answer and unknown-answer tests, no unsupported claims of completion.
- No additional app, database, dependency, or paid service for v1.
- Deliverables: INSTRUCTOR.md, GUIDE.md, TEMPLATES.md.