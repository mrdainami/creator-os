# Creator OS

Find a YouTube idea for your business, write the script in your voice and take it into NamiCut to record and edit. Creator OS is a free folder you open in Antigravity. It includes instructions for your AI agent and a board that opens in your browser.

**[Download Creator OS (.zip)](https://github.com/mrdainami/creator-os/releases/latest/download/Creator-OS.zip)**

You'll need [Antigravity](https://antigravity.google/download/) and [Python 3.9 or newer](https://www.python.org/downloads/). You can start with public YouTube research. Semrush adds Google search data. [NamiCut](https://namicut.tech/) is where you can record and edit. The apps you connect may have separate plans or usage limits.

## Start here

1. Unzip **Creator-OS.zip**. Move the **Creator OS** folder somewhere private on your computer.
2. In Antigravity, open that folder as a local project. Look for **studio.py** and **README.md** at the top level.
3. Start a new chat and paste this.

```text
Read AGENTS.md, set up my Creator OS and open my board. Walk me through it one step at a time.
```

Tell it who you help, what you sell or teach and one thing you can demonstrate. If you already have a channel, share its public link. Check **My brand** on the board.

## Make your first video

| Ask in chat | What to look for |
| --- | --- |
| What should I film next? | Pick quick research or add [Semrush](#connect-semrush). In **Discover**, compare the ideas and their sources. |
| Show me two openings in my voice. | First click **Choose for script** and save your brief. Give the agent a transcript or a video with accessible captions. |
| Use the second opening and write the script. | Review the draft in chat. |
| Save my approved script on a new NamiCut Page. | [Connect NamiCut](#connect-namicut). Open the Page and record or import your take. |
| Show me a first cut plan. | Check the proposed cuts before approving. Ask for changes, then approve the export. |
| Prepare this for YouTube. | Review titles, thumbnail ideas and the description. Check any image costs before generation. You decide when to publish. |

Open the **same folder** next time. **My ideas** keeps your saved ideas and projects. You can ask for a [channel review](#review-your-channel) or start a second video.

## Keep your work private

Download from this repository. Open only the Creator OS folder. Use a separate folder for each channel. Keep **workspace/** private, including brand photos, project notes, links and research. Keep a private backup before updating. Never post your working folder on GitHub or paste sign-in codes, passwords or API keys into chat.

The board opens in your browser with a fresh access key each time. Keep its launch link private. Apps with access to your files can still read your workspace. Your agent can share the text and files it reads with its provider. Check the selected workspace, requests for access, costs and destination before approving an action. The board loads YouTube thumbnails from i.ytimg.com. Ask the agent to stop the board when you're done.

## Teach your agent how you sound

Give it one of your videos or your channel and say “Learn my voice and hooks.” The agent can use public captions where available. If it can't read them, paste your opening and a few lines from a demonstration, or skip this step. You can give it two or three videos in the same format for a better comparison.

Check **My brand** for the speaking style, opening patterns and sources it actually used. Those notes stay in this folder and are included in downloaded briefs. Your agent may process captions using its AI provider. Keep private material out of samples. For lasting changes, say “Remember this for future scripts.” Changes for one video stay with that video. A full script lives in chat or on the NamiCut Page.

## Find a video worth making

**Discover** · Say “Find my next video idea” and the agent compares problems across your channel. It uses your saved audience, offer, topics and prior decisions. You can also save a Discover request from **New research** without entering a topic.

**Explore** · Say “Explore ways to teach my customers to record their first tutorial” or enter a topic in **New research → Explore**. The agent stays on that topic and compares different angles.

Both options start with public YouTube videos. Your agent looks for videos that outperform the same channel’s previous uploads. It needs at least five comparable videos to show a multiple. Expand the comparison under **YouTube** to check the counts. Rounded counts or broad age groups give an estimate. If a browser cannot read the channel, your agent will flag the missing evidence.

Choose **Semrush** to add Google search demand and competing pages. Review the cost in chat before running a report. For search data alone, say “Semrush only”. A ranking YouTube video can appear with its Google query even without view counts. No other research connector is required.

Saving a request puts it on the board. In the same folder, tell your agent “Start my selected request”. The agent asks before using report units. For a fresh search use **Research again**. For new angles without paying for the same data again, say “Use my saved research and try a different angle”.

## Connect NamiCut

1. [Open NamiCut](https://namicut.tech/) to get the app. Open the app and choose a workspace for your videos.
2. Choose **Settings → Agent connections** or **Agents → Set up agents**. Turn on **Agent access**. Keep NamiCut open.
3. Beside **Antigravity**, click **Connect**, review the change and confirm. Restart Antigravity if prompted. If it says **Connected**, continue to the check below. For another MCP client use **Any other agent → Copy setup** in its MCP settings.
4. In chat ask “Check my NamiCut workspace and list my projects without changing anything.” Check the folder before asking for a draft. If it fails, check the active workspace, access switch and connection, then restart your agent.
5. Open the named project and review **Page**. Ask for revisions there. Record your camera or screen or import footage. Ask the agent to plan a first cut, review the edit and approve the export. The agent can prepare your upload in **Publish**. You decide when to upload.

The connection persists across restarts and can reach projects in the chosen workspace. To disconnect, choose **⋯ → Disconnect** beside the agent. To disable access for every editor agent, turn off **Agent access**.

## Review your channel

Say **“Review my YouTube channel”** in the same folder. The agent uses the channel under **My brand**. It can start with publicly visible uploads. If the channel is private or dates are missing, share a small export with video titles, links, dates and view counts. You can ask for Shorts separately.

- **My brand → Channel review** shows what stood out and one idea to test. Open a thumbnail to check the video. **Explore this idea** opens an editable research request.
- **Update in chat** gives you a prompt to copy into your agent. Each new observation day adds a snapshot. Open the date menu to revisit an earlier review. Compare subscriber counts, total channel views and individual uploads that appear in both snapshots. Rounded figures can hide small changes.
- For a first-week comparison, supply the first seven reporting days of views for each of at least six consecutive uploads of the same format. The board divides first-week views by the median for the previous five. Public lifetime counts alone cannot tell you how quickly a video took off.
- Semrush can check Google search demand for a topic. The agent can reuse saved results or ask before a new report. YouTube supplies the channel numbers.

Your agent updates the board when you ask. There is no background sync. Review summaries and video links stay in the folder's workspace/studio.json. Keep this folder private. Share only the columns you need and remove account details from exports.

## Connect Semrush

1. Say “Use Semrush” in chat. Check [plan access](https://developer.semrush.com/api/v4/semrush-mcp/access/). You can always say “Use quick research” to continue with public sources.
2. In Antigravity open **Plugins → Marketplace**, search **Semrush**, open it and click **Add**. Tell the agent “Done”. If you already see **Added**, continue below.
3. In **Plugins → Installed → Semrush**, look under **Connections → Remote**. Click **Sign in** if needed. Verify the Semrush account and permissions before approving. Keep codes and credentials in the official sign-in window.
4. When **Remote** shows **Signed in**, return to your original chat and say “Done”. Your agent checks the available tools without running a report. If prompted, verify the tool matches the read-only check your agent described, then choose **Yes, allow this time → Submit**. Your agent returns to your question. Check the proposed country, search terms and [unit costs](https://developer.semrush.com/api/v4/semrush-mcp/api-units/) before approving a live report. Google search volume and YouTube views are separate measures.

If tools are missing, check Remote, then reopen your project in a fresh chat and say “Check Semrush access without running a report.” If your version has no Marketplace, use the [manual instructions](https://developer.semrush.com/api/v4/semrush-mcp/antigravity/). Avoid adding the same connection twice. To disconnect, manage the plugin under **Installed** and revoke access with Semrush where available.

## Local controls

The agent can run these for you from this folder. On Windows, use `py -3` or `python` in place of `python3`. Use a desktop session with a default browser.

- `python3 studio.py serve --open` opens the board in a private session on your computer. If the port is busy add `--port 0`. Stop your server with Ctrl+C.
- `python3 studio.py serve --open --demo --port 0` opens a separate Shop Studio example. Use `--demo` for its CLI commands too. No paid search is needed.
- `python3 studio.py read` shows setup status and counts. One channel per folder. Keep your existing workspace when updating the starter.

The board stores plain text in workspace/studio.json. Demo changes go to workspace/demo.json. NamiCut holds the actual Page and footage. Back up your private workspace separately and never upload it with the starter. The board uses a temporary key in that browser tab. Ask the agent to reopen it if you close the tab. Stop it when finished.

Your agent may send text and tool results to its AI provider. Search providers receive submitted queries and filters. YouTube preview images load from i.ytimg.com. Keep confidential data out of queries. Only use trusted folders and official sign-in flows. Never paste passwords, API keys or tokens into this folder, the board or chat.

## Save your Brand Kit

1. In **My brand**, open **Descriptions & links** to add a sample, sign-off and recurring public links. Describe how you speak in **Edit profile**.
2. Use **Thumbnail style** to set a default. Pick **Decide per video** to keep it flexible. **Add image** accepts PNG, JPEG and WebP. Choose **Face** for identity photos. Keep examples, logos and product screenshots separate.
3. Choose **Use in NamiCut**, copy the folder path, then go to **Edit → Graphics → My Library → Connect folder** in NamiCut. Paste the path. You can skip this step and work locally.
4. In your chat, say “Use my Brand Kit on this project.” NamiCut saves a snapshot under Instructions. Your connected folder includes all images. Face references are a separate selection. New defaults do not rewrite old projects. Ask to refresh a project's kit when needed.
5. In **My ideas → In production → Video details**, add the sponsor, tracking link, disclosure, freebie or a thumbnail override for this video. Then say “Prepare this for YouTube.” Review title and thumbnail directions before generation. Review the finished upload draft in NamiCut Publish.

Keep the entire workspace private. The board manages the generated workspace/brand-kit folder. Connect only this folder and keep it read-only in NamiCut. Edits made directly to generated files can be replaced. Moving the workspace requires reconnecting. Remove a reference to stop future reuse. Existing project snapshots and files shared with an image provider are separate copies. The starter ZIP excludes your workspace.
