import { createRequire } from 'module'; const require = createRequire(import.meta.url);

// artifacts/discord-bot/src/index.ts
import {
  Client,
  GatewayIntentBits,
  Events,
  REST,
  Routes
} from "discord.js";

// artifacts/discord-bot/src/setup.ts
import {
  ChannelType as ChannelType2,
  PermissionFlagsBits
} from "discord.js";

// artifacts/discord-bot/src/layout.ts
import { ChannelType } from "discord.js";
var OFFENCE_ROLES = {
  "1st": "! FIRST OFFENCE !",
  "2nd": "! SECOND OFFENCE !",
  "3rd": "! THIRD OFFENCE !",
  additional: "! LAST STRAW NO MERCY !"
};
var EXEMPTION_ROLE = "EXEMPTION TO EVERYTHING";
var TOP_CHANNELS = [
  { name: "\u{1F6D2}\u30FBstore.theterminal.gg", type: ChannelType.GuildText, readOnly: true, locked: true },
  { name: "\u{1F512}\u30FBmembers-0", type: ChannelType.GuildText, readOnly: true, locked: true, memberCount: true }
];
var CATEGORIES = [
  {
    name: "\u{1F338} | Starting Point",
    channels: [
      { name: "\u{1F98B}\u30FBwelcome", type: ChannelType.GuildText, readOnly: true },
      { name: "\u{1F4C4}\u30FBreaction-roles", type: ChannelType.GuildText, readOnly: true },
      { name: "\u2705\u30FBchain-of-command", type: ChannelType.GuildText, readOnly: true },
      { name: "\u{1F693}\u30FBcad-mdt", type: ChannelType.GuildText, readOnly: true }
    ]
  },
  {
    name: "\u{1F4E3} | Server Information",
    channels: [
      { name: "\u{1F4E3}\u30FBannouncements", type: ChannelType.GuildAnnouncement, readOnly: true },
      { name: "\u{1F3AB}\u30FBserver-information", type: ChannelType.GuildText, readOnly: true },
      { name: "\u{1F7E6}\u30FBserver-status", type: ChannelType.GuildText, readOnly: true },
      { name: "\u{1F7E9}\u30FBdonations-info", type: ChannelType.GuildText, readOnly: true },
      { name: "\u{1F369}\u30FBhall-of-idiots", type: ChannelType.GuildText, readOnly: true },
      { name: "\u{1F7EA}\u30FBbooster", type: ChannelType.GuildText, readOnly: true },
      { name: "\u{1F382}\u30FBbirthdays", type: ChannelType.GuildText },
      { name: "\u{1F389}\u30FBgiveaways", type: ChannelType.GuildText, readOnly: true },
      { name: "\u{1F4C5}\u30FBevents", type: ChannelType.GuildText, readOnly: true },
      { name: "\u{1F4B2}\u30FBstore", type: ChannelType.GuildText, readOnly: true }
    ]
  },
  {
    name: "\u{1F91D} | Get Involved",
    channels: [
      { name: "\u{1F91D}\u30FBrecruitment-announcements", type: ChannelType.GuildText, readOnly: true },
      { name: "\u{1F310}\u30FBjoin-our-discords", type: ChannelType.GuildText, readOnly: true },
      { name: "\u{1F6E1}\u30FBverified-civilian", type: ChannelType.GuildText, readOnly: true }
    ]
  },
  {
    name: "\u{1F91D} | Partners",
    channels: [
      { name: "\u{1F693}\u30FBfivepd", type: ChannelType.GuildText, readOnly: true },
      { name: "\u{1F30E}\u30FBcaliworld", type: ChannelType.GuildText, readOnly: true },
      { name: "\u{1F527}\u30FBxtramile-dev", type: ChannelType.GuildText, readOnly: true }
    ]
  },
  {
    name: "\u{1F6D2} | Store",
    channels: [
      { name: "\u{1F7E1}\u30FBcalicoins", type: ChannelType.GuildText, readOnly: true },
      { name: "\u{1F4FA}\u30FBhow-to-use", type: ChannelType.GuildText, readOnly: true }
    ]
  },
  {
    name: "\u{1F4CB} | Server Rules",
    channels: [
      { name: "\u{1F4CB}\u30FBserver-rules", type: ChannelType.GuildText, readOnly: true },
      { name: "\u{1F4C4}\u30FBdevhub-policies", type: ChannelType.GuildText, readOnly: true },
      { name: "\u{1F7EA}\u30FBrule-updates", type: ChannelType.GuildText, readOnly: true }
    ]
  },
  {
    name: "\u{1F4E3} | Community Information",
    channels: [
      { name: "\u{1F4E3}\u30FBcommunity-updates", type: ChannelType.GuildText, readOnly: true },
      { name: "\u{1F4FA}\u30FBfivem-changelog", type: ChannelType.GuildText, readOnly: true },
      { name: "\u{1F41B}\u30FBbug-reports", type: ChannelType.GuildText }
    ]
  },
  {
    name: "\u{1F4AC} | General Discussion",
    channels: [
      { name: "\u{1F4AC}\u30FBgeneral-chat", type: ChannelType.GuildText },
      { name: "\u{1F4AC}\u30FBoff-topic-chat", type: ChannelType.GuildText },
      { name: "\u{1F916}\u30FBbot-commands", type: ChannelType.GuildText },
      { name: "\u{1F43E}\u30FBpet-photos", type: ChannelType.GuildText },
      { name: "\u{1F697}\u30FBcar-photos", type: ChannelType.GuildText },
      { name: "\u{1F4BB}\u30FBtech-setups", type: ChannelType.GuildText },
      { name: "\u{1F5BC}\u30FBphotos", type: ChannelType.GuildText },
      { name: "\u{1F7E7}\u30FBhd-photos", type: ChannelType.GuildText },
      { name: "\u{1F602}\u30FBmemes", type: ChannelType.GuildText },
      { name: "\u{1F64C}\u30FBpraise", type: ChannelType.GuildText },
      { name: "\u{1F3AC}\u30FBsubmit-your-clips", type: ChannelType.GuildText },
      { name: "\u{1F534}\u30FBlive-now", type: ChannelType.GuildText },
      { name: "\u{1F3AF}\u30FBhumane-kills", type: ChannelType.GuildText },
      { name: "\u{1F3B5}\u30FBloading-screen-submissions", type: ChannelType.GuildText }
    ]
  },
  {
    name: "\u{1F399} Server Meeting",
    channels: [
      { name: "\u{1F399} Server Meeting", type: ChannelType.GuildVoice }
    ]
  },
  {
    name: "\u{1F310} Roleplay Hub",
    channels: [
      { name: "\u{1F310}\u30FBnew-content", type: ChannelType.GuildText, readOnly: true },
      { name: "\u{1F480}\u30FBcartel-de-madrazo", type: ChannelType.GuildText },
      { name: "\u{1F7E1}\u30FBthe-golden-point", type: ChannelType.GuildText },
      { name: "\u{1F4F0}\u30FBpress-release", type: ChannelType.GuildText, readOnly: true },
      { name: "\u{1F4F7}\u30FBinstapic", type: ChannelType.GuildText },
      { name: "\u{1F426}\u30FBbirdy", type: ChannelType.GuildText }
    ]
  },
  {
    name: "\u{1F3AB} | Server Support",
    channels: [
      { name: "\u{1F3AB}\u30FBmake-a-ticket", type: ChannelType.GuildText },
      { name: "\u{1F4AC}\u30FBsupport-chat", type: ChannelType.GuildText },
      { name: "\u{1F3AF}\u30FBrole-requests", type: ChannelType.GuildText }
    ]
  },
  {
    name: "\u{1F48E} | CaliRP Donators",
    donatorOnly: true,
    channels: [
      { name: "\u{1F4E3}\u30FBannouncements-donator", type: ChannelType.GuildAnnouncement, readOnly: true },
      { name: "\u{1F4AC}\u30FBdonator-chat", type: ChannelType.GuildText },
      { name: "\u{1F4CB}\u30FBdonator-requests", type: ChannelType.GuildText }
    ]
  },
  {
    name: "\u{1F3A4} | Open Interview's",
    channels: [
      { name: "\u{1F3A4} Interview Waiting", type: ChannelType.GuildVoice }
    ]
  },
  {
    name: "\u{1F513} Private Public VCs",
    channels: [
      { name: "\u{1F513} Waiting Room", type: ChannelType.GuildVoice }
    ]
  },
  {
    name: "\u{1F6E1} Staff Hangouts",
    staffOnly: true,
    channels: [
      { name: "\u{1F6E1} Staff Hangout", type: ChannelType.GuildVoice, staffOnly: true },
      { name: "\u2B50 High Staff Hangout", type: ChannelType.GuildVoice, highStaffOnly: true },
      { name: "\u{1F575} IAA Office", type: ChannelType.GuildVoice, highStaffOnly: true },
      { name: "\u{1F6E0} Head Developer Room", type: ChannelType.GuildVoice, highStaffOnly: true },
      { name: "\u{1F4CB} Staff Coord Room", type: ChannelType.GuildVoice, highStaffOnly: true },
      { name: "\u{1F451} Head Admin Room", type: ChannelType.GuildVoice, highStaffOnly: true }
    ]
  },
  {
    name: "\u{1F399} | Staff Rooms",
    staffOnly: true,
    channels: [
      { name: "\u{1F399} Staff Meeting", type: ChannelType.GuildVoice, staffOnly: true }
    ]
  },
  {
    name: "\u{1F451} Empty owner vcs",
    managementOnly: true,
    channels: [
      { name: "\u{1F4BB} Teo's Terminal", type: ChannelType.GuildVoice, managementOnly: true },
      { name: "\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500", type: ChannelType.GuildVoice, managementOnly: true },
      { name: "\u{1F338} REN'S DEN", type: ChannelType.GuildVoice, managementOnly: true },
      { name: "\u{1F3F0} RENS PRIVATE CASTLE", type: ChannelType.GuildVoice, managementOnly: true },
      { name: "\u{1F4BB} Ryan's Data Center", type: ChannelType.GuildVoice, managementOnly: true },
      { name: "\u2708 Serg's Cockpit", type: ChannelType.GuildVoice, managementOnly: true },
      { name: "\u{1F3B2} Monopoly", type: ChannelType.GuildVoice, managementOnly: true },
      { name: "\u{1F535} Hubble's HQ", type: ChannelType.GuildVoice, managementOnly: true },
      { name: "\u{1F310} USNORTHCOM", type: ChannelType.GuildVoice, managementOnly: true },
      { name: "\u2694 Vic's Domain", type: ChannelType.GuildVoice, managementOnly: true },
      { name: "\u{1F489} peptide lovers", type: ChannelType.GuildVoice, managementOnly: true },
      { name: "\u{1F954} Potato Paradise", type: ChannelType.GuildVoice, managementOnly: true },
      { name: "\u{1F3DF} Frank's Stadium", type: ChannelType.GuildVoice, managementOnly: true },
      { name: "\u{1F54C} Jerusalem, Palestine", type: ChannelType.GuildVoice, managementOnly: true },
      { name: "\u{1F3C6} Home of SBLX Champs", type: ChannelType.GuildVoice, managementOnly: true },
      { name: "\u{1F333} Project Cali HQ", type: ChannelType.GuildVoice, managementOnly: true },
      { name: "\u{1F354} Carson's Cave", type: ChannelType.GuildVoice, managementOnly: true },
      { name: "\u{1F451} longs office", type: ChannelType.GuildVoice, managementOnly: true },
      { name: "\u{1F4FF} Mustafa's Office", type: ChannelType.GuildVoice, managementOnly: true },
      { name: "\u2B50 The War Room", type: ChannelType.GuildVoice, managementOnly: true },
      { name: "\u{1F511} Loka's Office", type: ChannelType.GuildVoice, managementOnly: true }
    ]
  }
];

// artifacts/discord-bot/src/setup.ts
var MEMBER_COUNT_PATTERN = /^🔒・members-\d+$/;
function buildMemberCountName(template, count) {
  return template.replace(/-\d+$/, `-${count}`);
}
async function updateMemberCountChannels(guild) {
  const channel = guild.channels.cache.find(
    (c) => c.type === ChannelType2.GuildText && MEMBER_COUNT_PATTERN.test(c.name)
  );
  if (!channel) return;
  const desired = buildMemberCountName(channel.name, guild.memberCount);
  if (channel.name === desired) return;
  try {
    await channel.setName(desired, "Member count update");
  } catch (err) {
    console.error(`Failed to update member count for ${guild.name}:`, err);
  }
}

// artifacts/discord-bot/src/commands.ts
import {
  EmbedBuilder,
  PermissionFlagsBits as PermissionFlagsBits2,
  SlashCommandBuilder,
  MessageFlags,
  ChannelType as ChannelType3
} from "discord.js";

// artifacts/discord-bot/src/storage.ts
import { promises as fs } from "node:fs";
import path from "node:path";
var DATA_DIR = path.resolve(process.cwd(), "data");
var FILE = path.join(DATA_DIR, "rulebreaks.json");
var cache = null;
var writing = Promise.resolve();
async function load() {
  if (cache) return cache;
  try {
    const raw = await fs.readFile(FILE, "utf8");
    cache = JSON.parse(raw);
  } catch {
    cache = {};
  }
  return cache;
}
async function persist() {
  if (!cache) return;
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(FILE, JSON.stringify(cache, null, 2));
}
async function addRuleBreak(record) {
  const store = await load();
  store[record.guildId] ??= {};
  store[record.guildId][record.userId] ??= [];
  store[record.guildId][record.userId].push(record);
  writing = writing.then(persist).catch((e) => console.error("persist failed", e));
  await writing;
  return store[record.guildId][record.userId].length;
}
async function getRuleBreaks(guildId, userId) {
  const store = await load();
  return store[guildId]?.[userId] ?? [];
}
async function getGuildRuleBreaks(guildId) {
  const store = await load();
  const byUser = store[guildId] ?? {};
  return Object.values(byUser).flat();
}
async function clearRuleBreaks(guildId, userId) {
  const store = await load();
  const count = store[guildId]?.[userId]?.length ?? 0;
  if (store[guildId]) delete store[guildId][userId];
  writing = writing.then(persist).catch((e) => console.error("persist failed", e));
  await writing;
  return count;
}

// artifacts/discord-bot/src/commands.ts
async function ensureRole(guild, name, color) {
  const existing = guild.roles.cache.find((r) => r.name === name);
  if (existing) return existing;
  return guild.roles.create({ name, color, reason: "Auto-created by rule break system" });
}
function parsePenaltyToMs(penalty) {
  const min = penalty.match(/(\d+)\s*min/i);
  if (min) return parseInt(min[1], 10) * 6e4;
  const hr = penalty.match(/(\d+)\s*hour/i);
  if (hr) return parseInt(hr[1], 10) * 36e5;
  return null;
}
var MAX_TIMEOUT_MS = 28 * 24 * 60 * 60 * 1e3;
var RULE_MAP = {
  rule1: {
    title: "Rule 1 \u2014 No 67-related media",
    penalties: {
      "1st": "1 hour time-out",
      "2nd": "5 hour time-out",
      "3rd": "Permanent ban",
      additional: "Permanent ban"
    }
  },
  rule2: {
    title: "Rule 2 \u2014 No spamming GIFs/text",
    penalties: {
      "1st": "10 min time-out",
      "2nd": "1 hour time-out",
      "3rd": "4 hour time-out",
      additional: "Escalate at staff discretion"
    }
  },
  rule3: {
    title: "Rule 3 \u2014 Power-tripping / abuse of authority",
    penalties: {
      "1st": "10 min time-out",
      "2nd": "1 hour time-out",
      "3rd": "Removal of OP / Roles",
      additional: "Removal of OP / Roles"
    }
  },
  rule4: {
    title: "Rule 4 \u2014 Slur usage over the limit",
    penalties: {
      "1st": "10 min time-out",
      "2nd": "20 min time-out",
      "3rd": "1 hour time-out",
      additional: "Escalate at staff discretion"
    }
  },
  other: {
    title: "Other \u2014 Unlisted infraction",
    penalties: {
      "1st": "Staff discretion",
      "2nd": "Staff discretion",
      "3rd": "Staff discretion",
      additional: "Staff discretion"
    }
  }
};
function offenceLabelOf(offence) {
  return offence === "1st" ? "1st offence" : offence === "2nd" ? "2nd offence" : offence === "3rd" ? "3rd offence" : "Additional / repeat";
}
var commandBuilders = [
  // /ping
  new SlashCommandBuilder().setName("ping").setDescription("Check the bot's latency"),
  // /kick
  new SlashCommandBuilder().setName("kick").setDescription("Kick a member from the server").setDefaultMemberPermissions(PermissionFlagsBits2.KickMembers).addUserOption((o) => o.setName("user").setDescription("Member to kick").setRequired(true)).addStringOption((o) => o.setName("reason").setDescription("Reason").setRequired(false)),
  // /ban
  new SlashCommandBuilder().setName("ban").setDescription("Ban a member from the server").setDefaultMemberPermissions(PermissionFlagsBits2.BanMembers).addUserOption((o) => o.setName("user").setDescription("Member to ban").setRequired(true)).addIntegerOption(
    (o) => o.setName("delete-days").setDescription("Delete this many days of their messages (0-7)").setMinValue(0).setMaxValue(7)
  ).addStringOption((o) => o.setName("reason").setDescription("Reason").setRequired(false)),
  // /unban
  new SlashCommandBuilder().setName("unban").setDescription("Unban a user by ID").setDefaultMemberPermissions(PermissionFlagsBits2.BanMembers).addStringOption((o) => o.setName("user-id").setDescription("User ID").setRequired(true)).addStringOption((o) => o.setName("reason").setDescription("Reason").setRequired(false)),
  // /timeout
  new SlashCommandBuilder().setName("timeout").setDescription("Timeout a member").setDefaultMemberPermissions(PermissionFlagsBits2.ModerateMembers).addUserOption((o) => o.setName("user").setDescription("Member").setRequired(true)).addIntegerOption(
    (o) => o.setName("minutes").setDescription("Duration in minutes (max 40320 = 28 days)").setRequired(true).setMinValue(1).setMaxValue(40320)
  ).addStringOption((o) => o.setName("reason").setDescription("Reason").setRequired(false)),
  // /untimeout
  new SlashCommandBuilder().setName("untimeout").setDescription("Remove a member's timeout").setDefaultMemberPermissions(PermissionFlagsBits2.ModerateMembers).addUserOption((o) => o.setName("user").setDescription("Member").setRequired(true)),
  // /purge
  new SlashCommandBuilder().setName("purge").setDescription("Bulk delete recent messages in this channel").setDefaultMemberPermissions(PermissionFlagsBits2.ManageMessages).addIntegerOption(
    (o) => o.setName("count").setDescription("How many (1-100)").setRequired(true).setMinValue(1).setMaxValue(100)
  ).addUserOption((o) => o.setName("user").setDescription("Only delete messages from this user")),
  // /warn
  new SlashCommandBuilder().setName("warn").setDescription("Send a warning to a member").setDefaultMemberPermissions(PermissionFlagsBits2.ModerateMembers).addUserOption((o) => o.setName("user").setDescription("Member").setRequired(true)).addStringOption((o) => o.setName("reason").setDescription("Reason").setRequired(true)),
  // /lock
  new SlashCommandBuilder().setName("lock").setDescription("Prevent @everyone from sending messages in this channel").setDefaultMemberPermissions(PermissionFlagsBits2.ManageChannels),
  // /unlock
  new SlashCommandBuilder().setName("unlock").setDescription("Allow @everyone to send messages in this channel again").setDefaultMemberPermissions(PermissionFlagsBits2.ManageChannels),
  // /slowmode
  new SlashCommandBuilder().setName("slowmode").setDescription("Set slow mode for this channel").setDefaultMemberPermissions(PermissionFlagsBits2.ManageChannels).addIntegerOption(
    (o) => o.setName("seconds").setDescription("Seconds between messages (0 to disable, max 21600)").setRequired(true).setMinValue(0).setMaxValue(21600)
  ),
  // /role
  new SlashCommandBuilder().setName("role").setDescription("Manage member roles").setDefaultMemberPermissions(PermissionFlagsBits2.ManageRoles).addSubcommand(
    (s) => s.setName("add").setDescription("Add a role to a member").addUserOption((o) => o.setName("user").setDescription("Member").setRequired(true)).addRoleOption((o) => o.setName("role").setDescription("Role").setRequired(true))
  ).addSubcommand(
    (s) => s.setName("remove").setDescription("Remove a role from a member").addUserOption((o) => o.setName("user").setDescription("Member").setRequired(true)).addRoleOption((o) => o.setName("role").setDescription("Role").setRequired(true))
  ),
  // /userinfo
  new SlashCommandBuilder().setName("userinfo").setDescription("Show information about a member").addUserOption((o) => o.setName("user").setDescription("Member (defaults to you)")),
  // /serverinfo
  new SlashCommandBuilder().setName("serverinfo").setDescription("Show information about this server"),
  // /say
  new SlashCommandBuilder().setName("say").setDescription("Make the bot say something in this channel").setDefaultMemberPermissions(PermissionFlagsBits2.ManageMessages).addStringOption((o) => o.setName("message").setDescription("What to say").setRequired(true)),
  // /announce
  new SlashCommandBuilder().setName("announce").setDescription("Send an embedded announcement to a channel").setDefaultMemberPermissions(PermissionFlagsBits2.ManageMessages).addChannelOption(
    (o) => o.setName("channel").setDescription("Where to post").setRequired(true).addChannelTypes(ChannelType3.GuildText, ChannelType3.GuildAnnouncement)
  ).addStringOption((o) => o.setName("title").setDescription("Title").setRequired(true)).addStringOption((o) => o.setName("message").setDescription("Body").setRequired(true)),
  // /rule
  new SlashCommandBuilder().setName("rule").setDescription("Show the server rules"),
  // /help
  new SlashCommandBuilder().setName("help").setDescription("Show all available bot commands"),
  // /rulebreak (subcommands: log, history, clear)
  new SlashCommandBuilder().setName("rulebreak").setDescription("Rule violation logging and history").setDefaultMemberPermissions(PermissionFlagsBits2.ModerateMembers).addSubcommand(
    (sc) => sc.setName("log").setDescription("Log a rule violation against a member").addUserOption(
      (o) => o.setName("user").setDescription("Member who broke the rule").setRequired(true)
    ).addStringOption(
      (o) => o.setName("rule").setDescription("Which rule was broken").setRequired(true).addChoices(
        { name: "Rule 1 \u2014 67-related media", value: "rule1" },
        { name: "Rule 2 \u2014 Spamming GIFs/text", value: "rule2" },
        { name: "Rule 3 \u2014 Power-tripping / abuse of authority", value: "rule3" },
        { name: "Rule 4 \u2014 Slur usage over the limit", value: "rule4" },
        { name: "Other (specify in details)", value: "other" }
      )
    ).addStringOption(
      (o) => o.setName("offence").setDescription("Which offence is this for the user?").setRequired(true).addChoices(
        { name: "1st offence", value: "1st" },
        { name: "2nd offence", value: "2nd" },
        { name: "3rd offence", value: "3rd" },
        { name: "Additional / repeat", value: "additional" }
      )
    ).addStringOption(
      (o) => o.setName("details").setDescription("What happened? (required for Other)").setRequired(false)
    ).addAttachmentOption(
      (o) => o.setName("proof").setDescription("Optional screenshot/proof").setRequired(false)
    )
  ).addSubcommand(
    (sc) => sc.setName("history").setDescription("View a member's rule break history").addUserOption(
      (o) => o.setName("user").setDescription("Member to look up").setRequired(true)
    )
  ).addSubcommand(
    (sc) => sc.setName("clear").setDescription("Clear a member's rule break history (admin only)").addUserOption(
      (o) => o.setName("user").setDescription("Member to clear").setRequired(true)
    )
  ).addSubcommand(
    (sc) => sc.setName("stats").setDescription("Show server-wide rule break statistics")
  ),
  // /exempt
  new SlashCommandBuilder().setName("exempt").setDescription("Toggle the EXEMPTION TO EVERYTHING role on a member").setDefaultMemberPermissions(PermissionFlagsBits2.Administrator).addUserOption(
    (o) => o.setName("user").setDescription("Member to grant/remove exemption").setRequired(true)
  ).addStringOption(
    (o) => o.setName("action").setDescription("Grant or remove the exemption").setRequired(false).addChoices(
      { name: "Grant", value: "grant" },
      { name: "Remove", value: "remove" },
      { name: "Toggle (default)", value: "toggle" }
    )
  )
];
async function ephemeral(i, content) {
  if (i.deferred || i.replied) {
    await i.followUp({ content, flags: MessageFlags.Ephemeral });
  } else {
    await i.reply({ content, flags: MessageFlags.Ephemeral });
  }
}
function ensureGuild(i) {
  if (!i.guild) {
    void ephemeral(i, "This command must be used in a server.");
    return false;
  }
  return true;
}
async function getTargetMember(i, key = "user") {
  const user = i.options.getUser(key, true);
  const member = await i.guild.members.fetch(user.id).catch(() => null);
  return member;
}
var handlers = {
  ping: async (i) => {
    const sent = await i.reply({ content: "Pinging\u2026", flags: MessageFlags.Ephemeral, withResponse: true });
    const ts = sent.resource?.message?.createdTimestamp ?? Date.now();
    const latency = ts - i.createdTimestamp;
    await i.editReply(`Pong! Round-trip: ${latency}ms \xB7 WS: ${i.client.ws.ping}ms`);
  },
  kick: async (i) => {
    if (!ensureGuild(i)) return;
    const member = await getTargetMember(i);
    if (!member) return ephemeral(i, "Member not found.");
    if (!member.kickable) return ephemeral(i, "I can't kick that member (role hierarchy or missing perms).");
    const reason = i.options.getString("reason") ?? "No reason provided";
    await member.kick(reason);
    await ephemeral(i, `Kicked ${member.user.tag}. Reason: ${reason}`);
  },
  ban: async (i) => {
    if (!ensureGuild(i)) return;
    const user = i.options.getUser("user", true);
    const reason = i.options.getString("reason") ?? "No reason provided";
    const days = i.options.getInteger("delete-days") ?? 0;
    try {
      await i.guild.bans.create(user.id, { reason, deleteMessageSeconds: days * 86400 });
      await ephemeral(i, `Banned ${user.tag}. Reason: ${reason}`);
    } catch (err) {
      await ephemeral(i, `Failed to ban: ${err instanceof Error ? err.message : String(err)}`);
    }
  },
  unban: async (i) => {
    if (!ensureGuild(i)) return;
    const id = i.options.getString("user-id", true);
    const reason = i.options.getString("reason") ?? "No reason provided";
    try {
      await i.guild.bans.remove(id, reason);
      await ephemeral(i, `Unbanned <@${id}>.`);
    } catch (err) {
      await ephemeral(i, `Failed to unban: ${err instanceof Error ? err.message : String(err)}`);
    }
  },
  timeout: async (i) => {
    if (!ensureGuild(i)) return;
    const member = await getTargetMember(i);
    if (!member) return ephemeral(i, "Member not found.");
    if (!member.moderatable) return ephemeral(i, "I can't time out that member.");
    const minutes = i.options.getInteger("minutes", true);
    const reason = i.options.getString("reason") ?? "No reason provided";
    await member.timeout(minutes * 6e4, reason);
    await ephemeral(i, `Timed out ${member.user.tag} for ${minutes} minute(s). Reason: ${reason}`);
  },
  untimeout: async (i) => {
    if (!ensureGuild(i)) return;
    const member = await getTargetMember(i);
    if (!member) return ephemeral(i, "Member not found.");
    await member.timeout(null);
    await ephemeral(i, `Cleared timeout for ${member.user.tag}.`);
  },
  purge: async (i) => {
    if (!ensureGuild(i)) return;
    const channel = i.channel;
    if (!channel || !("bulkDelete" in channel)) return ephemeral(i, "Can't purge in this channel type.");
    const count = i.options.getInteger("count", true);
    const filterUser = i.options.getUser("user");
    await i.deferReply({ flags: MessageFlags.Ephemeral });
    let messages = await channel.messages.fetch({ limit: 100 });
    if (filterUser) messages = messages.filter((m) => m.author.id === filterUser.id);
    const slice = Array.from(messages.values()).slice(0, count);
    const deleted = await channel.bulkDelete(slice, true);
    await i.editReply(`Deleted ${deleted.size} message(s).`);
  },
  warn: async (i) => {
    if (!ensureGuild(i)) return;
    const member = await getTargetMember(i);
    if (!member) return ephemeral(i, "Member not found.");
    const reason = i.options.getString("reason", true);
    const embed = new EmbedBuilder().setColor(15844367).setTitle("Warning").setDescription(`${member} has been warned by ${i.user}.`).addFields({ name: "Reason", value: reason }).setTimestamp();
    if (i.channel && "send" in i.channel) {
      await i.channel.send({ embeds: [embed] });
    }
    try {
      await member.send(`You were warned in **${i.guild.name}**: ${reason}`);
    } catch {
    }
    await ephemeral(i, `Warned ${member.user.tag}.`);
  },
  lock: async (i) => {
    if (!ensureGuild(i)) return;
    const channel = i.channel;
    if (!channel || !("permissionOverwrites" in channel)) return ephemeral(i, "Can't lock this channel type.");
    await channel.permissionOverwrites.edit(i.guild.roles.everyone, { SendMessages: false });
    await ephemeral(i, "Channel locked.");
  },
  unlock: async (i) => {
    if (!ensureGuild(i)) return;
    const channel = i.channel;
    if (!channel || !("permissionOverwrites" in channel)) return ephemeral(i, "Can't unlock this channel type.");
    await channel.permissionOverwrites.edit(i.guild.roles.everyone, { SendMessages: null });
    await ephemeral(i, "Channel unlocked.");
  },
  slowmode: async (i) => {
    if (!ensureGuild(i)) return;
    const channel = i.channel;
    if (!channel || !("setRateLimitPerUser" in channel)) return ephemeral(i, "Can't set slowmode on this channel type.");
    const seconds = i.options.getInteger("seconds", true);
    await channel.setRateLimitPerUser(seconds);
    await ephemeral(i, seconds === 0 ? "Slowmode disabled." : `Slowmode set to ${seconds} seconds.`);
  },
  role: async (i) => {
    if (!ensureGuild(i)) return;
    const sub = i.options.getSubcommand();
    const member = await getTargetMember(i);
    if (!member) return ephemeral(i, "Member not found.");
    const role = i.options.getRole("role", true);
    const me = i.guild.members.me;
    if (!me || role.position >= me.roles.highest.position) {
      return ephemeral(i, "I can't manage that role \u2014 it's at or above my highest role.");
    }
    if (sub === "add") {
      await member.roles.add(role.id);
      await ephemeral(i, `Added ${role.name} to ${member.user.tag}.`);
    } else {
      await member.roles.remove(role.id);
      await ephemeral(i, `Removed ${role.name} from ${member.user.tag}.`);
    }
  },
  userinfo: async (i) => {
    if (!ensureGuild(i)) return;
    const user = i.options.getUser("user") ?? i.user;
    const member = await i.guild.members.fetch(user.id).catch(() => null);
    const embed = new EmbedBuilder().setColor(member?.displayColor ?? 5793266).setTitle(user.tag).setThumbnail(user.displayAvatarURL({ size: 256 })).addFields(
      { name: "ID", value: user.id, inline: true },
      { name: "Account created", value: `<t:${Math.floor(user.createdTimestamp / 1e3)}:R>`, inline: true }
    );
    if (member) {
      embed.addFields(
        {
          name: "Joined",
          value: member.joinedTimestamp ? `<t:${Math.floor(member.joinedTimestamp / 1e3)}:R>` : "Unknown",
          inline: true
        },
        {
          name: `Roles (${member.roles.cache.size - 1})`,
          value: member.roles.cache.filter((r) => r.id !== i.guild.roles.everyone.id).map((r) => r.toString()).slice(0, 20).join(" ") || "None"
        }
      );
    }
    await i.reply({ embeds: [embed], flags: MessageFlags.Ephemeral });
  },
  serverinfo: async (i) => {
    if (!ensureGuild(i)) return;
    const g = i.guild;
    const owner = await g.fetchOwner().catch(() => null);
    const embed = new EmbedBuilder().setColor(5793266).setTitle(g.name).setThumbnail(g.iconURL({ size: 256 }) ?? null).addFields(
      { name: "Owner", value: owner ? owner.user.tag : "Unknown", inline: true },
      { name: "Members", value: String(g.memberCount), inline: true },
      { name: "Channels", value: String(g.channels.cache.size), inline: true },
      { name: "Roles", value: String(g.roles.cache.size), inline: true },
      { name: "Boost level", value: `Tier ${g.premiumTier} (${g.premiumSubscriptionCount ?? 0} boosts)`, inline: true },
      { name: "Created", value: `<t:${Math.floor(g.createdTimestamp / 1e3)}:R>`, inline: true }
    );
    await i.reply({ embeds: [embed], flags: MessageFlags.Ephemeral });
  },
  say: async (i) => {
    if (!ensureGuild(i)) return;
    const message = i.options.getString("message", true);
    const channel = i.channel;
    if (!channel || !("send" in channel)) return ephemeral(i, "Can't send in this channel.");
    await channel.send(message);
    await ephemeral(i, "Sent.");
  },
  announce: async (i) => {
    if (!ensureGuild(i)) return;
    const channel = i.options.getChannel("channel", true);
    const title = i.options.getString("title", true);
    const message = i.options.getString("message", true);
    const target = await i.guild.channels.fetch(channel.id).catch(() => null);
    if (!target || !("send" in target)) return ephemeral(i, "Can't send to that channel.");
    const embed = new EmbedBuilder().setColor(5793266).setTitle(title).setDescription(message).setTimestamp();
    await target.send({ embeds: [embed] });
    await ephemeral(i, `Announcement posted in ${target}.`);
  },
  rule: async (i) => {
    const divider = "\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0";
    const guild = i.guild;
    const embed = new EmbedBuilder().setColor(11534368).setAuthor({
      name: guild?.name ?? "The Terminal",
      iconURL: guild?.iconURL({ size: 256 }) ?? void 0
    }).setTitle("\u{1F4DC}  \u27EA  THE TERMINAL \u2014 OFFICIAL RULEBOOK  \u27EB  \u{1F4DC}").setThumbnail(guild?.iconURL({ size: 512 }) ?? null).setDescription(
      `${divider}
> *Welcome to **The Terminal**.*
> *These rules are absolute. Staff decisions are final.*
> *Read carefully \u2014 ignorance is not a defence.*
${divider}`
    ).addFields(
      {
        name: "\u{1F51E}  RULE 1 \u2014 No 67-related media",
        value: "> *Zero tolerance. No matter what.*\n```diff\n- 1st offence \u279C 1 hour time-out\n- 2nd offence \u279C 5 hour time-out\n- 3rd offence \u279C Permanent ban\n```"
      },
      {
        name: "\u{1F4AC}  RULE 2 \u2014 No spamming GIFs or text",
        value: "> *Keep the chat readable for everyone.*\n```diff\n- 1st offence \u279C 10 min time-out\n- 2nd offence \u279C 1 hour time-out\n- 3rd offence \u279C 4 hour time-out\n```"
      },
      {
        name: "\u2696\uFE0F  RULE 3 \u2014 No power-tripping or abuse of authority",
        value: "> *All bans, kicks, and time-outs must include a reason and be validated.*\n```diff\n- 1st offence \u279C 10 min time-out\n- 2nd offence \u279C 1 hour time-out\n- 3rd offence \u279C Removal of OP / Roles\n```"
      },
      {
        name: "\u{1F5E3}\uFE0F  RULE 4 \u2014 Slur usage strictly limited",
        value: "> *Non-stop use of the n-word is forbidden. **Hard limit: 3.***\n```diff\n- 1st offence \u279C 10 min time-out\n- 2nd offence \u279C 20 min time-out\n- 3rd offence \u279C 1 hour time-out\n```"
      },
      { name: "\u200B", value: divider },
      {
        name: "\u2705  Acknowledgement",
        value: "> React below to confirm you've read and understood the rules.",
        inline: true
      },
      {
        name: "\u{1F6E1}\uFE0F  Exemption Role",
        value: "> Bypasses **everything** \u2014 *except the forbidden number (**67**).*",
        inline: true
      }
    ).setImage("https://singlecolorimage.com/get/b00020/800x4.png").setFooter({
      text: `${guild?.name ?? "The Terminal"} \xB7 CaliRP \u2014 Stay sharp.`,
      iconURL: guild?.iconURL({ size: 128 }) ?? void 0
    }).setTimestamp();
    await i.reply({ embeds: [embed] });
  },
  help: async (i) => {
    const divider = "\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0";
    const guild = i.guild;
    const embed = new EmbedBuilder().setColor(11534368).setAuthor({
      name: guild?.name ?? "The Terminal",
      iconURL: guild?.iconURL({ size: 256 }) ?? void 0
    }).setTitle("\u{1F6E0}\uFE0F  \u27EA  THE TERMINAL \u2014 COMMAND DIRECTORY  \u27EB  \u{1F6E0}\uFE0F").setThumbnail(guild?.iconURL({ size: 512 }) ?? null).setDescription(
      `${divider}
> *All available slash commands, grouped by purpose.*
> *Type \`/\` in any channel to start using one.*
${divider}`
    ).addFields(
      {
        name: "\u{1F528}  Moderation",
        value: "`/kick` `/ban` `/unban` `/timeout` `/untimeout` `/purge` `/warn`"
      },
      {
        name: "\u{1F512}  Channel Control",
        value: "`/lock` `/unlock` `/slowmode`"
      },
      {
        name: "\u{1F3AD}  Roles",
        value: "`/role add` `/role remove`"
      },
      {
        name: "\u2139\uFE0F  Info",
        value: "`/userinfo` `/serverinfo` `/ping`"
      },
      {
        name: "\u{1F4E3}  Utility",
        value: "`/say` `/announce` `/rule` `/help`"
      },
      {
        name: "\u{1F6A8}  Rule Enforcement",
        value: "`/rulebreak log` `/rulebreak history` `/rulebreak stats` `/rulebreak clear` `/exempt`"
      },
      { name: "\u200B", value: divider },
      {
        name: "\u{1F4A1}  Tip",
        value: "> Most moderation commands accept a `reason` \u2014 please always include one for the audit log."
      }
    ).setImage("https://singlecolorimage.com/get/b00020/800x4.png").setFooter({
      text: `${guild?.name ?? "The Terminal"} \xB7 CaliRP \u2014 Stay sharp.`,
      iconURL: guild?.iconURL({ size: 128 }) ?? void 0
    }).setTimestamp();
    await i.reply({ embeds: [embed], flags: MessageFlags.Ephemeral });
  },
  exempt: handlersExempt,
  rulebreak: async (i) => {
    if (!ensureGuild(i)) return;
    const sub = i.options.getSubcommand(true);
    if (sub === "history") return rulebreakHistory(i);
    if (sub === "clear") return rulebreakClear(i);
    if (sub === "stats") return rulebreakStats(i);
    const target = await getTargetMember(i);
    if (!target) return ephemeral(i, "Couldn't find that member.");
    const ruleKey = i.options.getString("rule", true);
    const offence = i.options.getString("offence", true);
    const details = i.options.getString("details") ?? "";
    const proof = i.options.getAttachment("proof");
    if (ruleKey === "other" && !details.trim()) {
      return ephemeral(i, "Please provide `details` when selecting **Other**.");
    }
    const ruleInfo = RULE_MAP[ruleKey];
    const offenceLabel = offenceLabelOf(offence);
    const penalty = ruleInfo.penalties[offence] ?? "Staff discretion";
    const divider = "\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0";
    const guild = i.guild;
    const embed = new EmbedBuilder().setColor(11534368).setAuthor({
      name: `${guild.name} \xB7 Rule Break Log`,
      iconURL: guild.iconURL({ size: 256 }) ?? void 0
    }).setTitle("\u{1F6A8}  \u27EA  RULE VIOLATION LOGGED  \u27EB  \u{1F6A8}").setThumbnail(target.user.displayAvatarURL({ size: 256 })).setDescription(
      `${divider}
> **Offender:** ${target} \`(${target.user.tag})\`
> **Reported by:** ${i.user} \`(${i.user.tag})\`
${divider}`
    ).addFields(
      { name: "\u{1F4DC}  Rule Broken", value: `**${ruleInfo.title}**` },
      { name: "\u{1F522}  Offence Number", value: `\`${offenceLabel}\``, inline: true },
      { name: "\u2696\uFE0F  Suggested Penalty", value: `\`${penalty}\``, inline: true },
      {
        name: "\u{1F4DD}  Details",
        value: details.trim() ? `> ${details.replace(/\n/g, "\n> ")}` : "*No additional details provided.*"
      }
    );
    if (proof) {
      if (proof.contentType?.startsWith("image/")) {
        embed.setImage(proof.url);
      } else {
        embed.addFields({ name: "\u{1F4CE}  Proof", value: `[${proof.name}](${proof.url})` });
      }
    }
    embed.setFooter({
      text: `User ID: ${target.id} \xB7 Logged`,
      iconURL: i.user.displayAvatarURL({ size: 128 })
    }).setTimestamp();
    let dmStatus = "\u2709\uFE0F  DM sent to the user.";
    try {
      const dmEmbed = new EmbedBuilder().setColor(11534368).setAuthor({
        name: `${guild.name} \xB7 Moderation Notice`,
        iconURL: guild.iconURL({ size: 256 }) ?? void 0
      }).setTitle("\u26A0\uFE0F  You have been logged for a rule violation").setThumbnail(guild.iconURL({ size: 512 }) ?? null).setDescription(
        `${divider}
> Hello ${target.user.username}, this is an automated notice from **${guild.name}**.
> A staff member has logged a rule violation against your account.
${divider}`
      ).addFields(
        { name: "\u{1F4DC}  Rule Broken", value: `**${ruleInfo.title}**` },
        { name: "\u{1F522}  Offence Number", value: `\`${offenceLabel}\``, inline: true },
        { name: "\u2696\uFE0F  Penalty", value: `\`${penalty}\``, inline: true },
        {
          name: "\u{1F4DD}  Staff Notes",
          value: details.trim() ? `> ${details.replace(/\n/g, "\n> ")}` : "*No additional details provided.*"
        },
        {
          name: "\u{1F4E3}  Appeal",
          value: "> If you believe this was issued in error, please contact a staff member or open a ticket in the server."
        }
      ).setFooter({ text: `${guild.name} \xB7 CaliRP` }).setTimestamp();
      if (proof?.contentType?.startsWith("image/")) {
        dmEmbed.setImage(proof.url);
      }
      await target.send({ embeds: [dmEmbed] });
    } catch {
      dmStatus = "\u26A0\uFE0F  Could not DM the user (DMs disabled or blocked).";
    }
    embed.addFields({ name: "\u{1F4EC}  DM Status", value: dmStatus });
    const logChannel = guild.channels.cache.find(
      (c) => c.isTextBased() && /mod[-_\s]?log|rule[-_\s]?break|punish/i.test(c.name)
    ) ?? i.channel;
    let postedTo = "this channel";
    if (logChannel && "send" in logChannel && logChannel.id !== i.channelId) {
      try {
        await logChannel.send({ embeds: [embed] });
        postedTo = `${logChannel}`;
      } catch {
      }
    }
    const actions = [];
    const isExempt = target.roles.cache.some((r) => r.name === EXEMPTION_ROLE);
    const enforceAnyway = ruleKey === "rule1";
    if (isExempt && !enforceAnyway) {
      actions.push("\u{1F6E1}\uFE0F User has **EXEMPTION TO EVERYTHING** \u2014 auto-punishment skipped.");
    } else {
      try {
        const desiredRoleName = OFFENCE_ROLES[offence];
        const tierRoleNames = Object.values(OFFENCE_ROLES);
        const toRemove = target.roles.cache.filter(
          (r) => tierRoleNames.includes(r.name) && r.name !== desiredRoleName
        );
        for (const r of toRemove.values()) {
          await target.roles.remove(r, "Rule break: superseded offence tier").catch(() => {
          });
        }
        const role = await ensureRole(guild, desiredRoleName, 16747520);
        if (!target.roles.cache.has(role.id)) {
          await target.roles.add(role, `Rule break: ${ruleInfo.title}`);
        }
        actions.push(`\u{1F396}\uFE0F Assigned role **${desiredRoleName}**.`);
      } catch (err) {
        actions.push(`\u26A0\uFE0F Couldn't assign offence role: ${err instanceof Error ? err.message : String(err)}`);
      }
      const lower = penalty.toLowerCase();
      if (lower.includes("permanent ban") || lower === "ban") {
        try {
          await target.ban({ reason: `Rule break: ${ruleInfo.title} (${offenceLabel})` });
          actions.push("\u{1F528} **Banned** from the server.");
        } catch (err) {
          actions.push(`\u26A0\uFE0F Ban failed: ${err instanceof Error ? err.message : String(err)}`);
        }
      } else if (lower.includes("removal of op")) {
        try {
          const stripList = ["Staff", "High Staff", "Management", "Admin", "Developer"];
          const toStrip = target.roles.cache.filter((r) => stripList.includes(r.name));
          for (const r of toStrip.values()) {
            await target.roles.remove(r, "Rule break: removal of OP/roles").catch(() => {
            });
          }
          actions.push(`\u{1FAAA} Removed OP/staff roles (${toStrip.size}).`);
        } catch (err) {
          actions.push(`\u26A0\uFE0F Role removal failed: ${err instanceof Error ? err.message : String(err)}`);
        }
      } else {
        const ms = parsePenaltyToMs(penalty);
        if (ms != null) {
          try {
            await target.timeout(Math.min(ms, MAX_TIMEOUT_MS), `Rule break: ${ruleInfo.title} (${offenceLabel})`);
            actions.push(`\u23F1\uFE0F Timed out for **${penalty}**.`);
          } catch (err) {
            actions.push(`\u26A0\uFE0F Timeout failed: ${err instanceof Error ? err.message : String(err)}`);
          }
        } else {
          actions.push("\u2139\uFE0F Penalty requires manual staff action \u2014 no auto-punishment applied.");
        }
      }
    }
    embed.addFields({ name: "\u{1F916}  Auto-Action", value: actions.map((a) => `> ${a}`).join("\n") });
    try {
      await addRuleBreak({
        id: `${Date.now()}-${target.id}`,
        userId: target.id,
        userTag: target.user.tag,
        guildId: guild.id,
        staffId: i.user.id,
        staffTag: i.user.tag,
        rule: ruleKey,
        ruleTitle: ruleInfo.title,
        offence,
        offenceLabel,
        penalty,
        details: details.trim(),
        proofUrl: proof?.url,
        timestamp: Date.now()
      });
    } catch (err) {
      console.error("Failed to persist rule break:", err);
    }
    if (postedTo === "this channel") {
      await i.reply({ embeds: [embed] });
    } else {
      await ephemeral(i, `\u2705 Rule break logged in ${postedTo}.`);
    }
  }
};
async function rulebreakHistory(i) {
  const guild = i.guild;
  const user = i.options.getUser("user", true);
  const records = await getRuleBreaks(guild.id, user.id);
  const divider = "\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0";
  const embed = new EmbedBuilder().setColor(11534368).setAuthor({
    name: `${guild.name} \xB7 Rule Break History`,
    iconURL: guild.iconURL({ size: 256 }) ?? void 0
  }).setTitle(`\u{1F4DA}  \u27EA  HISTORY \u2014 ${user.tag}  \u27EB  \u{1F4DA}`).setThumbnail(user.displayAvatarURL({ size: 256 })).setFooter({ text: `User ID: ${user.id}` }).setTimestamp();
  if (records.length === 0) {
    embed.setDescription(
      `${divider}
> \u2705 **${user.username}** has a clean record. No rule breaks logged.
${divider}`
    );
    await i.reply({ embeds: [embed], flags: MessageFlags.Ephemeral });
    return;
  }
  const ruleCounts = records.reduce((acc, r) => {
    acc[r.ruleTitle] = (acc[r.ruleTitle] ?? 0) + 1;
    return acc;
  }, {});
  const summary = Object.entries(ruleCounts).map(([title, n]) => `\u2022 **${title}** \u2014 \`${n}\``).join("\n");
  embed.setDescription(
    `${divider}
> **Total infractions:** \`${records.length}\`
${summary}
${divider}`
  );
  const recent = records.slice(-10).reverse();
  for (const r of recent) {
    const when = `<t:${Math.floor(r.timestamp / 1e3)}:R>`;
    const lines = [
      `**Rule:** ${r.ruleTitle}`,
      `**Offence:** \`${r.offenceLabel}\`  \xB7  **Penalty:** \`${r.penalty}\``,
      `**Staff:** \`${r.staffTag}\`  \xB7  ${when}`
    ];
    if (r.details) lines.push(`**Notes:** ${r.details.length > 200 ? r.details.slice(0, 200) + "\u2026" : r.details}`);
    embed.addFields({
      name: `\u{1F6A9}  Entry ${new Date(r.timestamp).toISOString().slice(0, 10)}`,
      value: lines.join("\n")
    });
  }
  if (records.length > 10) {
    embed.addFields({
      name: "\u200B",
      value: `*Showing 10 most recent of **${records.length}** total entries.*`
    });
  }
  await i.reply({ embeds: [embed], flags: MessageFlags.Ephemeral });
}
async function handlersExempt(i) {
  if (!ensureGuild(i)) return;
  const target = await getTargetMember(i);
  if (!target) return ephemeral(i, "Couldn't find that member.");
  const action = i.options.getString("action") ?? "toggle";
  const guild = i.guild;
  const role = await ensureRole(guild, EXEMPTION_ROLE, 8280002);
  const has = target.roles.cache.has(role.id);
  let outcome;
  if (action === "grant" || action === "toggle" && !has) {
    if (has) return ephemeral(i, `${target} already has **${EXEMPTION_ROLE}**.`);
    await target.roles.add(role, `Exemption granted by ${i.user.tag}`);
    outcome = "added";
  } else {
    if (!has) return ephemeral(i, `${target} doesn't have **${EXEMPTION_ROLE}**.`);
    await target.roles.remove(role, `Exemption removed by ${i.user.tag}`);
    outcome = "removed";
  }
  const divider = "\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0";
  const embed = new EmbedBuilder().setColor(outcome === "added" ? 8280002 : 9807270).setAuthor({
    name: `${guild.name} \xB7 Exemption ${outcome === "added" ? "Granted" : "Removed"}`,
    iconURL: guild.iconURL({ size: 256 }) ?? void 0
  }).setTitle(outcome === "added" ? "\u{1F6E1}\uFE0F  EXEMPTION GRANTED" : "\u{1F6AB}  EXEMPTION REMOVED").setThumbnail(target.user.displayAvatarURL({ size: 256 })).setDescription(
    `${divider}
> **Member:** ${target} \`(${target.user.tag})\`
> **By:** ${i.user} \`(${i.user.tag})\`
> **Role:** \`${EXEMPTION_ROLE}\`
` + (outcome === "added" ? `> *This member now bypasses all auto-punishments \u2014 **except Rule 1 (67-related media).***` : `> *Auto-punishments will now apply normally to this member.*`) + `
${divider}`
  ).setTimestamp();
  await i.reply({ embeds: [embed] });
}
async function rulebreakStats(i) {
  const guild = i.guild;
  const records = await getGuildRuleBreaks(guild.id);
  const divider = "\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0\u25B0";
  const embed = new EmbedBuilder().setColor(11534368).setAuthor({
    name: `${guild.name} \xB7 Rule Break Stats`,
    iconURL: guild.iconURL({ size: 256 }) ?? void 0
  }).setTitle("\u{1F4CA}  \u27EA  SERVER-WIDE RULE BREAK STATISTICS  \u27EB  \u{1F4CA}").setThumbnail(guild.iconURL({ size: 512 }) ?? null).setFooter({ text: `${guild.name} \xB7 CaliRP` }).setTimestamp();
  if (records.length === 0) {
    embed.setDescription(
      `${divider}
> \u2705 No rule breaks have been logged yet. Squeaky clean!
${divider}`
    );
    await i.reply({ embeds: [embed], flags: MessageFlags.Ephemeral });
    return;
  }
  const perUser = /* @__PURE__ */ new Map();
  const perRule = /* @__PURE__ */ new Map();
  const perStaff = /* @__PURE__ */ new Map();
  const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1e3;
  let weekCount = 0;
  for (const r of records) {
    const u = perUser.get(r.userId) ?? { tag: r.userTag, count: 0 };
    u.count++;
    u.tag = r.userTag;
    perUser.set(r.userId, u);
    perRule.set(r.ruleTitle, (perRule.get(r.ruleTitle) ?? 0) + 1);
    const s = perStaff.get(r.staffId) ?? { tag: r.staffTag, count: 0 };
    s.count++;
    s.tag = r.staffTag;
    perStaff.set(r.staffId, s);
    if (r.timestamp >= weekAgo) weekCount++;
  }
  const topOffenders = [...perUser.entries()].sort((a, b) => b[1].count - a[1].count).slice(0, 10).map(([id, v], idx) => `**${idx + 1}.** <@${id}> \`${v.tag}\` \u2014 \`${v.count}\``).join("\n");
  const ruleBreakdown = [...perRule.entries()].sort((a, b) => b[1] - a[1]).map(([title, n]) => `\u2022 **${title}** \u2014 \`${n}\``).join("\n");
  const topStaff = [...perStaff.entries()].sort((a, b) => b[1].count - a[1].count).slice(0, 5).map(([id, v], idx) => `**${idx + 1}.** <@${id}> \u2014 \`${v.count}\``).join("\n");
  embed.setDescription(
    `${divider}
> **Total infractions:** \`${records.length}\`
> **Unique offenders:** \`${perUser.size}\`
> **Last 7 days:** \`${weekCount}\`
${divider}`
  ).addFields(
    { name: "\u{1F3C6}  Top Offenders", value: topOffenders || "*None*" },
    { name: "\u{1F4DC}  Breakdown by Rule", value: ruleBreakdown || "*None*" },
    { name: "\u{1F6E1}\uFE0F  Most Active Staff", value: topStaff || "*None*" }
  );
  await i.reply({ embeds: [embed], flags: MessageFlags.Ephemeral });
}
async function rulebreakClear(i) {
  const member = i.member;
  if (!member?.permissions.has(PermissionFlagsBits2.Administrator)) {
    return ephemeral(i, "Only administrators can clear rule break history.");
  }
  const user = i.options.getUser("user", true);
  const count = await clearRuleBreaks(i.guild.id, user.id);
  await ephemeral(i, `\u{1F9F9} Cleared **${count}** rule break entr${count === 1 ? "y" : "ies"} for ${user}.`);
}
async function handleCommand(interaction) {
  const handler = handlers[interaction.commandName];
  if (!handler) return false;
  try {
    await handler(interaction);
  } catch (err) {
    console.error(`Error in /${interaction.commandName}:`, err);
    const msg = `Something went wrong: ${err instanceof Error ? err.message : String(err)}`;
    await ephemeral(interaction, msg).catch(() => {
    });
  }
  return true;
}

// artifacts/discord-bot/src/index.ts
var token = process.env.DISCORD_BOT_TOKEN;
if (!token) {
  console.error("Missing DISCORD_BOT_TOKEN environment variable");
  process.exit(1);
}
var client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMembers]
});
var memberUpdateTimers = /* @__PURE__ */ new Map();
function scheduleMemberCountUpdate(guildId) {
  const guild = client.guilds.cache.get(guildId);
  if (!guild) return;
  if (memberUpdateTimers.has(guildId)) return;
  const timer = setTimeout(async () => {
    memberUpdateTimers.delete(guildId);
    await updateMemberCountChannels(guild);
  }, 5 * 60 * 1e3);
  memberUpdateTimers.set(guildId, timer);
}
async function registerCommands() {
  if (!client.user) return;
  const rest = new REST({ version: "10" }).setToken(token);
  const body = commandBuilders.map((c) => c.toJSON());
  await rest.put(Routes.applicationCommands(client.user.id), { body });
  console.log(`Registered ${body.length} slash commands globally`);
  for (const guild of client.guilds.cache.values()) {
    try {
      await rest.put(
        Routes.applicationGuildCommands(client.user.id, guild.id),
        { body }
      );
      console.log(`Refreshed commands in guild "${guild.name}" (${guild.id})`);
    } catch (err) {
      console.error(`Failed to refresh commands in ${guild.name}:`, err);
    }
  }
}
client.once(Events.ClientReady, async (c) => {
  console.log(`Logged in as ${c.user.tag}`);
  const inviteUrl = `https://discord.com/oauth2/authorize?client_id=${c.user.id}&permissions=8&scope=bot%20applications.commands`;
  console.log(`Invite URL: ${inviteUrl}`);
  try {
    await registerCommands();
  } catch (err) {
    console.error("Failed to register commands:", err);
  }
  for (const guild of c.guilds.cache.values()) {
    try {
      await guild.members.fetch();
      await updateMemberCountChannels(guild);
    } catch (err) {
      console.error(`Initial member count sync failed for ${guild.name}:`, err);
    }
  }
  setInterval(async () => {
    for (const guild of client.guilds.cache.values()) {
      await updateMemberCountChannels(guild).catch(() => {
      });
    }
  }, 60 * 60 * 1e3);
});
client.on(Events.GuildMemberAdd, (m) => scheduleMemberCountUpdate(m.guild.id));
client.on(Events.GuildMemberRemove, (m) => scheduleMemberCountUpdate(m.guild.id));
client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isChatInputCommand()) return;
  await handleCommand(interaction);
});
client.login(token);
