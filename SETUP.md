# Set up ChatGPT and SiteGPT

Package version: [VERSION](VERSION).

Use your existing ChatGPT account to plan, build, and test a website chatbot in plain language. ChatGPT is your guide and agent. SiteGPT runs the chatbot that visitors use. You can start the practice lessons with ChatGPT alone.

**Why ChatBot.md?** This guide teaches the no-code, conversational ChatGPT path. SiteGPT also publishes its own [CLI agent skill](https://sitegpt.ai/agents/sitegpt-cli-skill.md) for agents that operate in a terminal, plus [developer tools and SDKs](https://sitegpt.ai/docs/developers/overview) for building software. Neither a terminal nor programming is required for this guide.

## 1. Get the project files into ChatGPT

1. Clone this repository or use **Code → Download ZIP** on GitHub and extract it. Keep the files together so the guide's links and images work.
2. Open a chat in ChatGPT. For an ongoing project, you can create a ChatGPT project and add the files as sources. Upload or attach these files from your copy:

   - [INSTRUCTOR.md](INSTRUCTOR.md)
   - [SKILL.md](chatbot-md/SKILL.md), [GUIDE.md](chatbot-md/references/GUIDE.md), and [TEMPLATES.md](chatbot-md/references/TEMPLATES.md)
   - [STATUS.md](STATUS.md)

3. Paste the [first-session prompt](PROMPTS.md#start-a-first-session). The agent will ask what your chatbot should do, who it serves, and whether you want to practise or work on a live bot.

Keep `STATUS.md` in the root of your project copy, beside this file. When an agent can edit that folder, it can update the file directly. If you attached a copy to ChatGPT, save the updated Markdown the agent gives you and replace the old project source or attach the latest copy in your next session. [OpenAI guide to ChatGPT projects](https://help.openai.com/en/articles/10169521-projects-in-chatgpt)

## 2. Connect SiteGPT for live work

The official ChatGPT connection uses SiteGPT's remote integration (MCP), so ChatGPT can use SiteGPT tools without your installing a local server or writing code. The connection requires an existing SiteGPT account and an eligible Growth-or-higher SiteGPT plan. For an existing chatbot, your own plan or its owner's plan may qualify. To create a new chatbot through the integration, **your own account** must qualify and your role and connection must allow creation. Use practice mode if you cannot meet these requirements. [SiteGPT plan and role rules](https://sitegpt.ai/docs/developers/authentication#which-plan-applies)

### Install and approve the connection

1. Open the [official SiteGPT plugin in ChatGPT](https://chatgpt.com/plugins/plugin_asdk_app_6a5f37c3468c81918c978e653fb84783) and select **Install plugin**.
2. Sign in to the intended SiteGPT account on its browser approval page. Review **Access**, chatbot access, and **Advanced permissions**. Start with **Read only** for inspection; grant live change access only when you need it and understand what the approval page allows.
3. Select **Connect** when the access is correct. Return to ChatGPT and select SiteGPT in a conversation and model that support the plugin in your workspace. If offered, mention SiteGPT with **@** or select it from the available apps.

This browser approval is the official plugin route. It does not require pasting a token into a conversation.

### Alternative: a securely configured local API token

If your ChatGPT session can operate a local environment, SiteGPT also supports a separate token-based connection. This is not the same as the browser-approved plugin and is not available in every ChatGPT client. The owner can create a scoped API token in SiteGPT’s **Agents** page, select only the permissions and chatbot access required, and choose an appropriate expiry. Use the secure credential storage or connection mechanism supported by your local environment. A token file must stay outside the project and repository, must not be attached to ChatGPT as a source or message, and must never be displayed, logged, or included in screenshots. If you cannot confirm a secure way to supply the token, stop and use the official plugin or practice mode.

The agent must verify which authorized SiteGPT interface it can actually use with this setup (for example, a supported local MCP connection). Follow the [official authentication reference](https://sitegpt.ai/docs/developers/authentication) and [SiteGPT agent skill](https://sitegpt.ai/agents/sitegpt-cli-skill.md) for a separately authorized technical setup. The learner should not have to write code or run terminal commands. Do not guess tool access, fall back to raw credentials after a connection error, or paste the older Billing-page API key. The same ChatBot.md approval and verification rules apply whichever authorized connection you choose.

If a token was accidentally shared, uploaded or committed, revoke it through SiteGPT, replace it securely if still needed, and check for unauthorized use before resuming.

[Official ChatGPT connection steps](https://sitegpt.ai/docs/developers/mcp#connect-the-remote-server) · [Token and credential reference](https://sitegpt.ai/docs/developers/authentication) · [ChatGPT connected apps](https://help.openai.com/en/articles/11487775-connected-apps-in-chatgpt)

### Choose the access you need

There are three independent checks on access: the account's plan, your role on the chatbot, and the permission granted to the connection. A scope is a permission for a particular type of action. Read permission lets an agent inspect information; write permission lets it make changes; delete permission is distinct and allows specified removals. For example, deleting knowledge or an entire bot requires the corresponding delete scope (knowledge:delete or chatbots:delete), not just write access. Always check the specific operation and its role requirements. Having an available tool does not prove your connection can use it.

| Your task | Permissions to check (scope names for troubleshooting) |
| --- | --- |
| Find an existing bot | `chatbots:read` |
| Create a new bot | `chatbots:write` and `chatbots:read`; your own plan and account/creation access must allow it. |
| Read and update knowledge | `knowledge:read`, `knowledge:write` |
| Read and change instructions | `instructions:read`, `instructions:write` |
| Inspect or change settings | `settings:read`; add `settings:write` only if making an approved change. |
| Send live test messages | `conversations:write`; check conversation read permission if inspecting responses or history separately. |

These are relevant permission examples, not a claim that the plugin requests exactly this set or that every feature is available. Check the actual tool requirements and the grants shown on your approval page. A token limited to particular existing chatbots cannot create a different chatbot; choose this narrower access for maintenance if supported by your setup. If new-bot creation requires broader access, consider creating the bot yourself in the dashboard, then connecting with access restricted to that bot. Do not grant deletion, billing, token management, team or unrelated permissions just to take the course.

If you need to change or remove a grant, open **Agents → MCP connections** in SiteGPT (or the API Tokens list for a manually issued token). Review the connection's permissions and revoke unused or overly broad connections there. Reconnecting alone does not revoke the earlier connection. Use the narrowest supported access and avoid automatically broadening it in response to an error.

[Official scopes](https://sitegpt.ai/docs/developers/authentication#scopes) · [MCP tools and required permissions](https://sitegpt.ai/docs/developers/mcp-tools) · [Manage connections](https://sitegpt.ai/docs/developers/mcp#manage-connections)

## 3. Check the connection

Start by asking ChatGPT:

```text
List my SiteGPT chatbots.
```

Look for an actual SiteGPT result from the selected, authorized integration. If you chose a local token connection, ask the agent to identify its supported interface without displaying the token. Match the intended bot by name and ID, and confirm that it belongs to the right account. A successful read does not prove that creation, updates or test messages are allowed. An empty list may reflect access restrictions rather than an empty account. Ask the owner to confirm the intended account, chatbot access and available capacity before proposing creation.

Before the first live action of a session, ask the instructor to check the current official docs and changelog, the connected tools and the relevant permissions. Record the date, source links, intended bot, and access status in your own STATUS.md. If the connection cannot reveal a permission or limit, confirm it on the SiteGPT approval or Agents page; do not ask the agent to test access by making an unapproved change.

### Troubleshoot before trying again

| What you see | What to do |
| --- | --- |
| SiteGPT is absent or no tools appear | Complete the browser connection, confirm your ChatGPT workspace and model support the plugin, and retry the read-only check. Use practice mode if unavailable. |
| Approval page fails to return | Confirm the SiteGPT account in the same browser and check whether the browser blocked the approval page. Reconnect if necessary. |
| `401 TOKEN_NOT_VALID` or another authentication failure | Stop live actions. The connection or token may be invalid, expired or revoked. Reconnect securely; never paste a credential into chat. |
| `403 TOKEN_SCOPE_NOT_ALLOWED` | A needed permission is missing. Check the returned required scopes and the approved connection. Keep changes blocked until the owner explicitly approves any necessary access. |
| `403 ROLE_PERMISSION_REQUIRED` | Your dashboard role does not permit the action. Ask the owner or authorized admin to review the role; do not bypass it. |
| `403 PLAN_UPGRADE_REQUIRED` | Verify which account's plan covers the chatbot or creation. Do not upgrade or spend automatically. Continue in practice if unavailable. |
| `404 CHATBOT_NOT_FOUND` | Stop. Recheck the account, bot ID and access; never create a duplicate as a fallback. |
| `429 RATE_LIMITED` | Pause according to the returned message. Before retrying a write, inspect the current state and obtain fresh approval under SKILL.md. |
| Other `429` usage or message-limit errors | Check the exact code and remaining usage. Pause rather than treating exhausted quota as a temporary rate limit. |
| Timeout or server error | A save may already have succeeded. Inspect saved state before proposing a fresh approved attempt. |
| Training is pending or failed | Wait or inspect the failure and propose one correction. Mark dependent tests NOT RUN until content is available. |
| A policy or workspace restriction prevents an action | Respect the restriction. Use an authorized manual dashboard step only if permitted; do not switch credentials or surfaces to bypass it. |

If the error is unfamiliar, ask for the actual error code and a sanitized explanation, consult the official reference, and stop until the next safe step is clear. Do not send a real visitor message just to test permissions.

[SiteGPT connection troubleshooting](https://sitegpt.ai/docs/developers/mcp#troubleshooting) · [MCP errors and limits](https://sitegpt.ai/docs/developers/mcp-tools#errors) · [SiteGPT changelog](https://sitegpt.ai/docs/changelog/overview)

Documentation checked December 25, 2026. Product behavior, permission names and account limits can change; verify at each live session rather than treating this date as account-specific validation. The token path requires its own successful read-only connection check before any live change.

## 4. Work through one lesson at a time

Open the [beginner guide](chatbot-md/references/GUIDE.md) and use the [prompt library](PROMPTS.md) to start, resume, test, or maintain a bot. In practice mode, follow the Maple Cafe example and mark results **SIMULATED**. In live mode, follow the [approval and readback gates](chatbot-md/SKILL.md#live-action-gates): confirm the target and proposed change, reply with the matching approval token, and review the actual result before moving on. The [templates](chatbot-md/references/TEMPLATES.md) provide the brief, starter tests, and completion checklist.

Before a website installation, verify that approved knowledge is available, the intended instructions are active, and the required live tests pass. Website installation needs the owner's separate approval. Use the preview and record deployment as **NOT RUN** until the owner approves and verifies installation.

## 5. Risks, limitations and responsibilities

ChatBot.md is a free educational workflow, not a security or compliance product. Its approval prompts are instructions for the AI agent to follow; they are not technical controls that can guarantee an unauthorized action will be blocked. Separate technical enforcement is outside the scope of this free workflow. ChatGPT and SiteGPT account or service charges may still apply.

- The agent may misunderstand a request, select the wrong bot, skip an instruction or report a result incorrectly. Use the narrowest available permissions, check the target and proposed changes yourself, and verify the saved result.
- Chatbot answers may be incorrect, outdated or inappropriate. Review approved sources, test before publishing, provide a human fallback where appropriate, and retest after changes.
- Do not upload secrets, private customer information, or material you are not authorized to share. Review what visitors can access, and keep a copy of approved knowledge and instructions before making changes.
- Live actions and test messages can consume service allowances. Changes may be difficult to undo. Do not authorize spending, deletion, access expansion or public installation without understanding the consequences.
- The person or business operating the chatbot should review its use, permissions, data handling, answers and website deployment against its own requirements. This guide does not provide legal advice, certify compliance, or guarantee accuracy, safety or suitability for a particular business.

Use practice mode or read-only access when you are unsure. For higher-risk, unattended or sensitive workflows, consider independent technical controls and appropriate professional review before going live.
