const { SlashCommandBuilder, PermissionFlagsBits, ChannelType, EmbedBuilder, MessageFlags } = require('discord.js');

const COLORS = { blue: 0x5865f2, green: 0x57f287, red: 0xed4245, gold: 0xfee75c };

module.exports = {
  data: new SlashCommandBuilder()
    .setName('announce')
    .setDescription('إرسال إعلان بشكل امبيد في روم')
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild)
    .setDMPermission(false)
    .addChannelOption((o) => o.setName('channel').setDescription('روم الإعلان').setRequired(true).addChannelTypes(ChannelType.GuildText, ChannelType.GuildAnnouncement))
    .addStringOption((o) => o.setName('title').setDescription('العنوان').setRequired(true).setMaxLength(200))
    .addStringOption((o) => o.setName('message').setDescription('النص (اكتب \\n لسطر جديد)').setRequired(true).setMaxLength(4000))
    .addStringOption((o) => o.setName('color').setDescription('اللون').addChoices(
      { name: 'أزرق', value: 'blue' }, { name: 'أخضر', value: 'green' },
      { name: 'أحمر', value: 'red' }, { name: 'ذهبي', value: 'gold' },
    ))
    .addAttachmentOption((o) => o.setName('image').setDescription('صورة (اختياري)')),

  async execute(i) {
    const channel = i.options.getChannel('channel');
    const image = i.options.getAttachment('image');

    const need = [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages, PermissionFlagsBits.EmbedLinks];
    if (!channel.permissionsFor(i.guild.members.me).has(need)) {
      return i.reply({ content: `ما عندي صلاحية الإرسال أو الامبيد في ${channel}.`, flags: MessageFlags.Ephemeral });
    }
    if (image && !image.contentType?.startsWith('image/')) {
      return i.reply({ content: 'الملف لازم يكون صورة.', flags: MessageFlags.Ephemeral });
    }

    const embed = new EmbedBuilder()
      .setColor(COLORS[i.options.getString('color') || 'blue'])
      .setTitle(i.options.getString('title'))
      .setDescription(i.options.getString('message').replaceAll('\\n', '\n'))
      .setFooter({ text: i.guild.name, iconURL: i.guild.iconURL() ?? undefined })
      .setTimestamp();
    if (image) embed.setImage(image.url);

    // parse: [] = الإعلان ما يمنشن @everyone ولا أي أحد
    await channel.send({ embeds: [embed], allowedMentions: { parse: [] } });
    await i.reply({ content: `✅ تم إرسال الإعلان في ${channel}`, flags: MessageFlags.Ephemeral });
  },
};
