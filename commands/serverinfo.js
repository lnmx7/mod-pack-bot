const { SlashCommandBuilder, EmbedBuilder, ChannelType } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('serverinfo')
    .setDescription('معلومات السيرفر')
    .setDMPermission(false),

  async execute(i) {
    const g = i.guild;
    const owner = await g.fetchOwner().catch(() => null);
    const count = (...types) => g.channels.cache.filter((c) => types.includes(c.type)).size;
    const created = Math.floor(g.createdTimestamp / 1000);

    const embed = new EmbedBuilder()
      .setColor(0x5865f2)
      .setTitle(g.name)
      .setThumbnail(g.iconURL({ size: 256 }))
      .addFields(
        { name: '👑 المالك', value: owner ? `${owner}` : 'غير معروف', inline: true },
        { name: '👥 الأعضاء', value: `${g.memberCount}`, inline: true },
        { name: '🎭 الرتب', value: `${g.roles.cache.size - 1}`, inline: true }, // -1 = @everyone
        { name: '💬 الرومات', value: `كتابي: ${count(ChannelType.GuildText)} • صوتي: ${count(ChannelType.GuildVoice, ChannelType.GuildStageVoice)} • كاتيجوري: ${count(ChannelType.GuildCategory)}` },
        { name: '🚀 البوست', value: `المستوى ${g.premiumTier} (${g.premiumSubscriptionCount || 0})`, inline: true },
        { name: '😀 الإيموجي', value: `${g.emojis.cache.size}`, inline: true },
        { name: '📅 تاريخ الإنشاء', value: `<t:${created}:D> (<t:${created}:R>)` },
      )
      .setFooter({ text: `ID: ${g.id}` });

    await i.reply({ embeds: [embed] });
  },
};
