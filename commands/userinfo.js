const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

const ago = (ms) => `<t:${Math.floor(ms / 1000)}:R>`; // وقت نسبي يتحدث تلقائياً في ديسكورد

module.exports = {
  data: new SlashCommandBuilder()
    .setName('userinfo')
    .setDescription('معلومات عن عضو')
    .addUserOption((o) => o.setName('user').setDescription('العضو (الافتراضي أنت)')),

  async execute(i) {
    const user = i.options.getUser('user') || i.user;
    const member = await i.guild.members.fetch(user.id).catch(() => null); // ممكن يكون خارج السيرفر

    const roles = member
      ? member.roles.cache.filter((r) => r.id !== i.guild.id).sort((a, b) => b.position - a.position).map((r) => r.toString())
      : [];

    const embed = new EmbedBuilder()
      .setColor(member?.displayColor || 0x2b2d31)
      .setAuthor({ name: user.tag, iconURL: user.displayAvatarURL() })
      .setThumbnail(user.displayAvatarURL({ size: 256 }))
      .addFields(
        { name: 'ID', value: user.id, inline: true },
        { name: 'أُنشئ الحساب', value: ago(user.createdTimestamp), inline: true },
        { name: 'انضم للسيرفر', value: member ? ago(member.joinedTimestamp) : '—', inline: true },
        { name: `الرتب (${roles.length})`, value: roles.slice(0, 15).join(' ') || '—' },
      )
      .setTimestamp();

    await i.reply({ embeds: [embed] });
  },
};
