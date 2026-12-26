# Set up ChatGPT and SiteGPT

Use your existing ChatGPT account to plan, build, and test a website chatbot in plain language. ChatGPT is your guide and agent. SiteGPT runs the chatbot that visitors use. You can start the practice lessons with ChatGPT alone.

## 1. Get the project files into ChatGPT

1. Clone this repository or use **Code → Download ZIP** on GitHub and extract it. Keep the files together so the guide's links and images work.
2. Open a chat in ChatGPT. For an ongoing project, you can create a ChatGPT project and add the files as sources. Upload or attach these files from your copy:

   - [INSTRUCTOR.md](INSTRUCTOR.md)
   - [SKILL.md](chatbot-md/SKILL.md), [GUIDE.md](chatbot-md/references/GUIDE.md), and [TEMPLATES.md](chatbot-md/references/TEMPLATES.md)
   - [STATUS.md](STATUS.md)

3. Paste the [first-session prompt](PROMPTS.md#start-a-first-session). The agent will ask what your chatbot should do, who it serves, and whether you want to practise or work on a live bot.

Keep `STATUS.md` in the root of your project copy, beside this file. When an agent can edit that folder, it can update the file directly. If you attached a copy to ChatGPT, save the updated Markdown the agent gives you and replace the old project source or attach the latest copy in your next session. [OpenAI guide to ChatGPT projects](https://help.openai.com/en/articles/10169521-projects-in-chatgpt)

## 2. Connect SiteGPT for live work

Live work needs a SiteGPT account, access to the intended chatbot, and SiteGPT API access through an eligible Growth-or-higher plan on your account or the chatbot owner's account. SiteGPT applies your dashboard role and the permissions you approve. In ChatGPT, choose an available model that supports the SiteGPT plugin in your workspace. [SiteGPT plan eligibility](https://sitegpt.ai/docs/developers/authentication.md#which-plan-applies) · [ChatGPT connected apps](https://help.openai.com/en/articles/11487775-connected-apps-in-chatgpt)

The SiteGPT docs describe this browser setup:

1. Open the [SiteGPT plugin in ChatGPT](https://chatgpt.com/plugins/plugin_asdk_app_6a5f37c3468c81918c978e653fb84783) and select **Install plugin**.
2. On SiteGPT's approval page, sign in to the account that owns or can manage your bot. Review the requested permissions and which chatbots the connection can access. Choose **Read only** if you only want to inspect a bot. For live creation, updates, or agent-run test messages, review the permissions needed for those actions before continuing. Select **Connect** when the access is correct.
3. Return to ChatGPT. If the interface asks you to select an app, choose SiteGPT from the available apps in the chat, or mention it with **@**. The browser approval handles sign-in for this workflow. Keep API tokens out of chat and repository files.

[SiteGPT's ChatGPT connection steps and access options](https://sitegpt.ai/docs/developers/mcp#connect-the-remote-server)

## 3. Check the connection

Run this read-only check from the SiteGPT docs in the ChatGPT conversation you plan to use:

```text
List my SiteGPT chatbots.
```

Look for a result from the connected SiteGPT tool. Confirm the listed bot is yours before authorizing a change. If the result is an empty list and you expect to create your first bot, ask the agent to verify creation access and limits before proposing that step.

| What you see | What to do |
| --- | --- |
| SiteGPT is missing or unavailable | Check **Settings → Plugins** and try a conversation and model that support SiteGPT in your workspace. Use practice mode while access is unavailable. |
| Connection works, but you cannot make a change | Check whether you granted read-only access and whether your SiteGPT role permits that action. Review connected apps on SiteGPT's **Agents** page. |
| SiteGPT reports that a plan upgrade is required | Ask the owner to verify plan eligibility. You can continue with the practice lessons. |

[SiteGPT troubleshooting and connection management](https://sitegpt.ai/docs/developers/mcp#troubleshooting)

## 4. Work through one lesson at a time

Open the [beginner guide](chatbot-md/references/GUIDE.md) and use the [prompt library](PROMPTS.md) to start, resume, test, or maintain a bot. In practice mode, follow the Maple Cafe example and mark results **SIMULATED**. In live mode, confirm the target and proposed change, then review the actual result before moving on. The [templates](chatbot-md/references/TEMPLATES.md) provide the brief, starter tests, and completion checklist.

Before a website installation, verify that approved knowledge is available, the intended instructions are active, and the required live tests pass. Website installation needs the owner's separate approval. Use the preview and record deployment as **NOT RUN** until the owner approves and verifies installation.

## 5. Risks, limitations and responsibilities

ChatBot.md is a free educational workflow, not a security or compliance product. Its approval prompts are instructions for the AI agent to follow; they are not technical controls that can guarantee an unauthorized action will be blocked. Separate technical enforcement is outside the scope of this free workflow. ChatGPT and SiteGPT account or service charges may still apply.

- The agent may misunderstand a request, select the wrong bot, skip an instruction or report a result incorrectly. Use the narrowest available permissions, check the target and proposed changes yourself, and verify the saved result.
- Chatbot answers may be incorrect, outdated or inappropriate. Review approved sources, test before publishing, provide a human fallback where appropriate, and retest after changes.
- Do not upload secrets, private customer information, or material you are not authorized to share. Review what visitors can access, and keep a copy of approved knowledge and instructions before making changes.
- Live actions and test messages can consume service allowances. Changes may be difficult to undo. Do not authorize spending, deletion, access expansion or public installation without understanding the consequences.
- The person or business operating the chatbot should review its use, permissions, data handling, answers and website deployment against its own requirements. This guide does not provide legal advice, certify compliance, or guarantee accuracy, safety or suitability for a particular business.

Use practice mode or read-only access when you are unsure. For higher-risk, unattended or sensitive workflows, consider independent technical controls and appropriate professional review before going live.
