const { SlashCommandBuilder } = require('discord.js');
const Tools = require('../../classes/Tools.js');

const COMMANDS = [
    ['rank', 'View your XP, level, and cooldown'],
    ['top', 'View the server XP leaderboard'],
    ['calculate', 'See how much XP you need to reach a level'],
    ['sync', 'Re-apply your level reward roles'],
    ['rewardrole', 'Grant a role at a certain level (manage server)'],
    ['multiplier', 'Set role/channel XP multipliers (manage server)'],
    ['addxp', 'Add, remove, or set a member\'s XP (manage server)'],
    ['clear', 'Reset a member\'s XP cooldown (manage server)'],
    ['xpconfig', 'Configure the whole XP system (manage server)'],
];

module.exports = {
    data: new SlashCommandBuilder()
        .setName('help')
        .setDescription('List the bot\'s commands.'),

    async execute(interaction) {
        const int = interaction;
        const tools = new Tools(int.client, int);

        const embed = tools.createEmbed({
            author: { name: 'Gamer Central XP Bot', iconURL: int.client.user.displayAvatarURL() },
            description: COMMANDS.map(([name, desc]) => `${tools.commandTag(name)} — ${desc}`).join('\n'),
            footer: 'Server admins: run /xpconfig enable to get started.'
        });
        return int.reply({ embeds: [embed], ephemeral: true });
    }
};
