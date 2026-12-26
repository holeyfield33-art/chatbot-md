# Set up ChatGPT and SiteGPT

Package version: [VERSION](VERSION).

Use your existing ChatGPT account to plan, create, and test a SiteGPT chatbot in plain language. SiteGPT runs the bot and has separate plan and permission requirements. Practice mode works with ChatGPT alone. [ChatGPT pricing](https://chatgpt.com/pricing) · [SiteGPT pricing](https://sitegpt.ai/pricing)

## 1. Get the project files into ChatGPT

1. Clone this repository or use **Code → Download ZIP** and extract it. Keep the whole folder so the skill can find the root files and images.
2. Open **ChatGPT Desktop**, select **Codex**, and open the extracted project folder. The folder to select contains `SETUP.md` and `AGENTS.md`. [ChatGPT Desktop navigation](https://help.openai.com/en/articles/20001276-moving-to-the-new-chatgpt-desktop-app)
3. Paste the [first-session prompt](PROMPTS.md#start-a-first-session). Ask the agent to confirm which files it can read, then choose practice or live mode.

### Required project files

The seven files are [SETUP.md](SETUP.md), [AGENTS.md](AGENTS.md), [INSTRUCTOR.md](INSTRUCTOR.md), [SKILL.md](chatbot-md/SKILL.md), [GUIDE.md](chatbot-md/references/GUIDE.md), [TEMPLATES.md](chatbot-md/references/TEMPLATES.md), and [STATUS.md](STATUS.md). Open the whole repository in Codex or provide all seven in the chat. If your project has a file limit, upload the five lesson and status files and paste the contents of `SETUP.md` and `AGENTS.md` into the chat as clearly labeled text. Uploaded files are reference sources. Paste the startup prompt as a message so the agent knows which rules to follow. If the agent cannot read the skill or another required file, use practice while you locate it. [ChatGPT project sources and limits](https://help.openai.com/en/articles/10169521-projects-in-chatgpt)

Keep `STATUS.md` in the root of your project copy, beside this file. When an agent can edit that folder, it can update the file directly. If you attached a copy to ChatGPT, save the updated Markdown the agent gives you and replace the old project source or attach the latest copy in your next session. [OpenAI guide to ChatGPT projects](https://help.openai.com/en/articles/10169521-projects-in-chatgpt)

## 2. Connect SiteGPT for live work

The Windows Desktop route uses a local SiteGPT MCP server. The browser-approved plugin is an alternate connection. Both require an existing SiteGPT account with qualifying Growth-or-higher access. To create a new bot through the integration, **your own account** must qualify, own the creation permission, and have an available slot. [SiteGPT plan and role rules](https://sitegpt.ai/docs/developers/authentication#which-plan-applies)

### Windows Desktop with a private token

1. Ask your local agent or a trusted administrator to set up Node.js 22 or later and install the pinned official SiteGPT CLI in `%LOCALAPPDATA%\ChatBot.md`. The helper uses this PowerShell command without a credential:

   ```powershell
   npm.cmd install --prefix (Join-Path $env:LOCALAPPDATA 'ChatBot.md') --save-exact --ignore-scripts @sitegpt/cli@0.13.0
   ```

2. In the SiteGPT **Agents** page, personally authorize a token with only the permissions needed. Start with read access. If you intend to create a new bot, verify creation eligibility and capacity first. An owner can separately grant `chatbots:read` and `chatbots:write` for **All accessible chatbots**. A token restricted to particular bot IDs cannot create a new one. Verify the account and usage from read-only tools or the owner's dashboard. Keep destructive, billing, token-management, and unrelated grants off.
3. Open `%LOCALAPPDATA%\ChatBot.md` in File Explorer. In a local text editor, save `sitegpt.env` in that folder, outside the repository, as plain text. The file must have exactly one line, with your real token replacing the placeholder. In Notepad, use **Save as type → All files** to avoid a hidden `.txt` extension. Close the file before opening ChatGPT, taking screenshots, or recording.

   ```dotenv
   SITEGPT_API_TOKEN=<paste-your-token-here>
   ```

4. In ChatGPT Desktop, open **Settings → MCP servers → Add server**. Name it `sitegpt-local`, choose **STDIO**, and use `node` as the command (or the absolute `node.exe` path if needed). Add the absolute path to the repository's [launcher](tools/sitegpt-mcp.mjs) as **one argument**, even if the path contains spaces. Save and **Restart**. Start a local Codex conversation in the project. [Desktop MCP settings](https://learn.chatgpt.com/docs/extend/mcp#connect-codex-to-an-mcp-server)
5. Run the [read-only check](#3-check-the-connection). The local launcher explicitly reads the private file and supplies the token to the official SiteGPT CLI. Keep the token out of chat, uploads, MCP settings, source control, and recordings. If the file is missing or blank, fix it locally before proceeding. If a token was exposed, revoke it in SiteGPT and review recent activity.

### Alternative: browser-approved SiteGPT plugin

1. Open the [official SiteGPT plugin in ChatGPT](https://chatgpt.com/plugins/plugin_asdk_app_6a5f37c3468c81918c978e653fb84783) and select **Install plugin**.
2. Sign in to the intended SiteGPT account on its browser approval page. Review **Access**, chatbot access, and **Advanced permissions**. Start with **Read only** for inspection; grant live change access only when you need it and understand what the approval page allows.
3. Select **Connect** when the access is correct. Return to ChatGPT and select SiteGPT in a conversation and model that support the plugin in your workspace. If offered, mention SiteGPT with **@** or select it from the available apps.

This browser approval is the official plugin route. It does not require pasting a token into a conversation.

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
| SiteGPT is absent or no tools appear | For Desktop, restart the MCP server and check `/mcp` in the local Codex conversation. For the plugin, finish browser approval and confirm the workspace supports it. Use practice while the connection is unavailable. |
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
| A policy or workspace restriction prevents an action | Stop at the restriction. Use practice mode or have the owner review the limitation independently. |

If the error is unfamiliar, ask for the actual error code and a sanitized explanation, consult the official reference, and stop until the next safe step is clear. Do not send a real visitor message just to test permissions.

[SiteGPT connection troubleshooting](https://sitegpt.ai/docs/developers/mcp#troubleshooting) · [MCP errors and limits](https://sitegpt.ai/docs/developers/mcp-tools#errors) · [SiteGPT changelog](https://sitegpt.ai/docs/changelog/overview)

Documentation checked December 25, 2026. Product behavior, permission names and account limits can change; verify at each live session rather than treating this date as account-specific validation. The token path requires its own successful read-only connection check before any live change.

## 4. Work through one lesson at a time

Open the [beginner guide](chatbot-md/references/GUIDE.md) and use the [prompt library](PROMPTS.md) to start, resume, test, or maintain a bot. In practice mode, follow the Maple Cafe example and mark results **SIMULATED**. In live mode, follow the [approval and readback gates](chatbot-md/SKILL.md#live-action-gates): confirm the target and proposed change, reply with the matching approval token, and review the actual result before moving on. The [templates](chatbot-md/references/TEMPLATES.md) provide the brief, starter tests, and completion checklist.

Website installation and maintenance are separate from Desktop onboarding. The setup walkthrough ends at a verified SiteGPT bot.

### Capture the setup and creation demo

1. Do the token setup off-camera. Close the credential editor and unrelated windows. In a clean Codex conversation, use `/mcp` to confirm `sitegpt-local` is connected, then dismiss the menu and run the read-only check. Ask the agent to show only fictional bot names and the number of available slots.
2. For the setup screenshot, keep the project name, the read-only prompt, and the sanitized result in one frame. On Windows, use **Win+Shift+S** and drag around the chat pane. If you also want to show the `.env` format, use a separate image of the placeholder from this guide. Review at full size for credentials, emails, IDs, private paths, and unrelated chats.
3. Start the recording after the connection is verified. Paste the [one-bot creation prompt](PROMPTS.md#create-one-demo-bot), show the exact approval block and your matching reply, then show the bot in the read-back list. Crop out the actual bot ID before sharing. If no slot is available, mark live creation **NOT RUN** and record a clearly labeled practice walkthrough or wait for an eligible account with capacity.

## 5. Risks, limitations and responsibilities

ChatBot.md is a free educational workflow, not a security or compliance product. Its approval prompts are instructions for the AI agent to follow; they are not technical controls that can guarantee an unauthorized action will be blocked. Separate technical enforcement is outside the scope of this free workflow. ChatGPT and SiteGPT account or service charges may still apply.

- The agent may misunderstand a request, select the wrong bot, skip an instruction or report a result incorrectly. Use the narrowest available permissions, check the target and proposed changes yourself, and verify the saved result.
- Chatbot answers may be incorrect, outdated or inappropriate. Review approved sources, test before publishing, provide a human fallback where appropriate, and retest after changes.
- Do not upload secrets, private customer information, or material you are not authorized to share. Review what visitors can access, and keep a copy of approved knowledge and instructions before making changes.
- Live actions and test messages can consume service allowances. Changes may be difficult to undo. Do not authorize spending, deletion, access expansion or public installation without understanding the consequences.
- The person or business operating the chatbot should review its use, permissions, data handling, answers and website deployment against its own requirements. This guide does not provide legal advice, certify compliance, or guarantee accuracy, safety or suitability for a particular business.

Use practice mode or read-only access when you are unsure. For higher-risk, unattended or sensitive workflows, consider independent technical controls and appropriate professional review before going live.
