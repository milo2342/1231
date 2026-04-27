# The Terminal — Discord Bot

Single-file Discord moderation bot for The Terminal / CaliRP. No build step.

## Requirements
- Node.js 20+
- A Discord bot token (https://discord.com/developers/applications)
- Enable the **Server Members Intent** on the bot's settings page

## Setup
    npm install
    cp .env.example .env   # then put your token in
    npm start

The bot prints an invite link in the console on startup.

## Files
- `index.js` — the entire bot, pre-bundled
- `package.json` — only depends on `discord.js`

## Data
Rule break history is saved to `data/rulebreaks.json` in the working
directory. Make sure your host allows persistent disk writes if you want
history to survive restarts.

## Commands
- Moderation: `/kick` `/ban` `/unban` `/timeout` `/untimeout` `/purge` `/warn`
- Channels:   `/lock` `/unlock` `/slowmode`
- Roles:      `/role add` `/role remove`
- Info:       `/userinfo` `/serverinfo` `/ping`
- Utility:    `/say` `/announce` `/rule` `/help`
- Rules:      `/rulebreak log|history|stats|clear` `/exempt`

On every startup the bot re-registers all commands (globally **and** in every
guild it's in), so commands always refresh after a restart.
