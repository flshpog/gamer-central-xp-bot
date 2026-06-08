# Gamer Central XP Bot

A Discord XP and leveling bot. Members earn XP by chatting, level up on a
configurable curve, and can be granted reward roles at certain levels. Everything
is configured through slash commands — there's no web dashboard.

## Commands

| Command | What it does |
| --- | --- |
| `/rank [member]` | View XP, level, progress, cooldown, and multipliers |
| `/top [page] [member]` | Paginated server leaderboard |
| `/calculate <target> [member]` | How much XP / how many messages to reach a level |
| `/sync [member]` | Re-apply level reward roles |
| `/rewardrole <role> <level>` | Grant a role at a level (or `0` to remove) — *manage server* |
| `/multiplier role\|channel ...` | Set role/channel XP multipliers — *manage server* |
| `/addxp <member> <xp> [operation]` | Add/set XP or levels — *manage server* |
| `/clear <member>` | Reset a member's XP cooldown — *manage server* |
| `/xpconfig <subcommand>` | Configure gain, curve, level-ups, leaderboard, etc. — *manage server* |
| `/help` | List the commands |

## Setup

1. `npm install`
2. Copy `.env.example` to `.env` and fill in `BOT_TOKEN` (and optionally `GUILD_ID`
   for instant command updates in a single server).
3. `npm start`
4. In your server, an admin runs `/xpconfig enable` to turn on XP gain.

The bot only needs the **Guilds** and **Guild Messages** intents — no privileged
intents. Give it the **Manage Roles** permission (and place its role above any
reward roles) if you want it to grant level roles.

## Storage

Per-server data is stored as JSON in `data/servers.json` (gitignored). Single
process only — don't run multiple instances against the same data directory.
