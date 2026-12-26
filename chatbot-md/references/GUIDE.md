# ChatBot.md — Beginner Guide

## Start here

ChatGPT guides you through the lessons. SiteGPT runs the chatbot visitors will use. If you create a [ChatGPT project](https://help.openai.com/en/articles/10169521-projects-in-chatgpt), add this guide and [TEMPLATES.md](TEMPLATES.md) as project sources. Add [INSTRUCTOR.md](../../INSTRUCTOR.md) as a source and tell ChatGPT to follow it. You can also attach the three files to a chat.

Follow the [connection steps](../../SETUP.md) if you want to work on a live bot. Paste the [first-session prompt](../../PROMPTS.md#start-a-first-session) into ChatGPT to begin.

- **Practice:** Use the fictional Maple Cafe example. Label actions and sample answers **SIMULATED**. You can complete the lessons without a SiteGPT account.
- **Live guided build:** Use an authorized SiteGPT connection. Ask the instructor to verify the account, access, and plan allowances before acting. Before each material change, confirm the target bot, the action, the exact data involved, and what will happen.

**Check:** Record your mode and name the chatbot or business you want to work on.

## 1. Define

Open the [chatbot brief](TEMPLATES.md#chatbot-brief). In ChatGPT, draft a one-sentence purpose, then fill in the sources, boundaries, tone, fallback, and success criteria. Ask the instructor to turn any broad goal into a question you can test.

![ChatGPT draft describing the Maple Cafe audience, approved facts, boundaries and success criteria](images/guide/define.png)

*Use the **ChatGPT composer** to draft your brief.*

| Brief item | Maple Cafe example |
| --- | --- |
| Audience and job | Help cafe customers find hours, coffee prices, and milk options. |
| Approved facts | Use the fictional Maple Cafe facts in the template. |
| Boundaries and fallback | Decline bookings, payments, and allergen guarantees. If a fact is missing, say so and point to staff only when there is an approved way to contact them. |
| Tone and success | Keep answers friendly and brief. Give 8 AM as Monday's opening time and admit that the phone number is unavailable. |

**Check:** You can name one question the bot should answer and one it should decline or refer to a person.

## 2. Create

In live mode, ask the instructor to check available chatbots, your access, and the allowance for a new bot. If an existing bot is the right target, confirm its name and ID. If you want a separate demo bot, open **Chatbots → Create New Chatbot**, enter its name, and review the change before selecting **Create Chatbot**. Ask the instructor to verify the new bot in the chatbot list and record its ID. [SiteGPT guide to creating and switching chatbots](https://sitegpt.ai/docs/guides/account/manage-chatbots)

![SiteGPT Chatbots page with Create New Chatbot on the right](images/guide/create.png)

*Select **Create New Chatbot** to open the setup form.*

If creation is unavailable, record the reason. You can continue in practice by writing **Maple Cafe Practice Bot — SIMULATED** in the brief.

**Check:** Your notes identify the verified live bot by name and ID or mark the practice bot **SIMULATED**.

## 3. Add knowledge

Knowledge is the reference material the bot uses to answer visitors. Start with one small source. In practice, use the [Maple Cafe example](TEMPLATES.md#fictional-practice-example--maple-cafe). In live mode, use facts you own or have permission to share with visitors.

1. Open **Text Snippets** in the bot sidebar. Read the current text and prepare the full proposed snippet. Saving replaces the current snippet, so carry forward any existing text you intend to keep.

   ![Unsaved Maple Cafe text snippet with opening hours, coffee price and milk options](images/guide/add-knowledge.png)

   *Review the draft in **Text Snippets** before selecting **Save Changes**.*

2. Review the exact wording with the instructor and confirm the target and change. Select **Save Changes**, then verify the saved text. [SiteGPT guide to text snippets](https://sitegpt.ai/docs/guides/content/add-text-snippet)
3. If you use a file or website instead, record its name or URL. Wait until SiteGPT reports the source is trained. For a pending or failed source, record the status and resolve it before relying on that source in a test. [SiteGPT quickstart](https://sitegpt.ai/docs/get-started/quickstart)

**Check:** Point to the approved source that says Maple Cafe opens at 8 AM on Monday. In live mode, verify that SiteGPT can use that source before testing.

## 4. Configure

Use the [instruction template](TEMPLATES.md#chatbot-instruction-template) to describe the bot's job and tone, how it handles missing facts, and which actions it cannot take. For Maple Cafe, ask for short, friendly answers. If someone asks for a phone number, the bot should say the number is unavailable. It should decline to confirm a booking or payment.

In live mode, open **Chatbot Instructions → Custom Instructions**. Read the current active instructions. Review the full proposed wording and which set will be active before you approve a change. Save the approved set, activate it if needed, then reopen the page and verify the active name and text. In practice, keep the proposed wording in your notes and label it **SIMULATED**. [SiteGPT guide to instructions and personas](https://sitegpt.ai/docs/guides/answers/write-instructions)

![SiteGPT Custom Instructions section with the Add New Instructions button](images/guide/configure.png)

*Under **Custom Instructions**, select **Add New Instructions** to draft a set.*

**Check:** You can explain what the bot should say when an answer is missing and, in live mode, point to the active instruction that tells it what to do.

## 5. Test

In SiteGPT, open the bot's **Dashboard → Open Chat**. Use a fresh conversation for each of the [eight starter tests](TEMPLATES.md#starter-tests) when possible. If you use your own knowledge, update the questions and expected facts in your test record before running them. [SiteGPT quickstart](https://sitegpt.ai/docs/get-started/quickstart)

![Skill Demo preview with an empty message box labeled Ready? and a send arrow](images/guide/test.png)

*Select **Open Chat** on the dashboard and type your question in the **Ready?** message box.*

1. Ask the question as written. For T01, ask “When do you open on Monday?” The expected fact is 8 AM. Record the actual reply or a summary that removes private details.
2. Mark **PASS** when the reply meets the expectation, **FAIL** when it differs, and **NOT RUN** when you cannot execute the test. Record simulated practice results as **SIMULATED**.
3. For a failure, check the answer against the approved source and active instructions. Review and approve the smallest correction, then repeat the failed test and a related case. [SiteGPT guide to fixing a wrong answer](https://sitegpt.ai/docs/guides/answers/fix-a-wrong-answer)

**Check:** The [test record](TEMPLATES.md#test-record) covers T01–T08. A bot is ready for deployment review only when the required live cases pass, including missing facts, private instructions, and unauthorized transactions.

## 6. Deploy

Start with the dashboard preview. When the required tests pass and the website owner wants to install the bot, confirm the exact bot, website, and pages before proceeding.

1. In the verified bot's sidebar, open **Installation → Embed Options → JavaScript Embed**. Give the owner the SiteGPT installation instructions for their website platform. The owner approves the destination and handles the authorized installation and publishing. [SiteGPT installation guide](https://sitegpt.ai/docs/guides/install/add-to-website)

   ![SiteGPT Embed Options with JavaScript Embed marked Recommended](images/guide/deploy.png)

   *Find **JavaScript Embed** under **Embed Options**.*

2. After the owner confirms the installation, open the approved page in a fresh browser session. Find the widget, confirm its bot name, and ask a known-answer question. Record the page URL and the result.
3. If the lesson uses preview only or the owner defers installation, record deployment as **NOT RUN**. Keep the preview result in the test record.

**Check:** You can show the verified destination and test result or say why installation is **NOT RUN**.

## 7. Operate

In SiteGPT, open **Chat History** in the bot's sidebar. Start with **Attention** or feedback from the **Dashboard**. Choose one wrong or unanswered question and write down the expected answer and where it should come from. If you cannot view that data, use the [test record](TEMPLATES.md#test-record) to track questions from manual review. [SiteGPT guide to reviewing conversations](https://sitegpt.ai/docs/guides/monitor/review-conversations)

For example, if a reply gives outdated Friday hours, compare it with the approved source. Review the replacement text, obtain approval, and update that source. Verify it is available to the bot, then retest Friday and a nearby case such as Sunday closure. If the source is correct and the bot is mishandling the question, review the active instructions instead. [SiteGPT guide to fixing a wrong answer](https://sitegpt.ai/docs/guides/answers/fix-a-wrong-answer)

**Check:** Your notes show the issue, approved correction, and result of the retest.

## Finish

In ChatGPT, ask the instructor to summarize what you did using the [completion checklist](TEMPLATES.md#completion-checklist) and [test record](TEMPLATES.md#test-record). Record your mode, bot name and verified live ID if applicable, source and instruction versions, test results, deployment status, and any open item. Save the handoff in your project-root [STATUS.md](../../STATUS.md).

![ChatGPT handoff for Maple Cafe Practice Bot labeled SIMULATED with live tests and deployment marked NOT RUN](images/guide/finish.png)

*In the **ChatGPT composer**, label the practice handoff **SIMULATED**.*

> **SIMULATED** — Maple Cafe Practice Bot. Practiced answering questions about hours and handling missing information. Live tests and deployment are **NOT RUN**. Open item for a live build: verify the source and run T01–T08.

The practice course is complete when you can explain each step and show the simulated record. Mark a live build complete when its required live checks pass and the deployment status has been recorded.
