const { SlashCommandBuilder, PermissionFlagsBits, ChannelType, MessageFlags } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('slowmode')
    .setDescription('تحديد الوضع البطيء في روم')
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageChannels)
    .setDMPermission(false)
    .addIntegerOption((o) => o.setName('seconds').setDescription('الثواني بين كل رسالة (0 = إيقاف، الحد الأقصى 21600)').setRequired(true).setMinValue(0).setMaxValue(21600))
    .addChannelOption((o) => o.setName('channel').setDescription('الروم (الحالي لو تركته فاضي)').addChannelTypes(ChannelType.GuildText)),

  async execute(i) {
    const channel = i.options.getChannel('channel') || i.channel;
    const seconds = i.options.getInteger('seconds');

    try {
      await channel.setRateLimitPerUser(seconds, `${i.user.username}: slowmode`);
    } catch (err) {
      console.error(err);
      return i.reply({ content: 'ما قدرت أغيّر الوضع البطيء، تأكد إن عندي صلاحية Manage Channels في الروم.', flags: MessageFlags.Ephemeral });
    }
    await i.reply(seconds ? `🐢 الوضع البطيء في ${channel}: ${seconds} ثانية` : `⚡ تم إيقاف الوضع البطيء في ${channel}`);
  },
};
