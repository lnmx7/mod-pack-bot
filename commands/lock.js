const { SlashCommandBuilder, PermissionFlagsBits, ChannelType, MessageFlags } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('lock')
    .setDescription('قفل أو فتح الكتابة في روم')
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageChannels)
    .setDMPermission(false)
    .addStringOption((o) => o.setName('action').setDescription('الإجراء').setRequired(true).addChoices(
      { name: 'قفل', value: 'lock' },
      { name: 'فتح', value: 'unlock' },
    ))
    .addChannelOption((o) => o.setName('channel').setDescription('الروم (الحالي لو تركته فاضي)').addChannelTypes(ChannelType.GuildText)),

  async execute(i) {
    const channel = i.options.getChannel('channel') || i.channel;
    const lock = i.options.getString('action') === 'lock';

    try {
      // false = منع الكتابة عن الكل، null = إرجاعها للوضع الطبيعي
      await channel.permissionOverwrites.edit(
        i.guild.roles.everyone,
        { SendMessages: lock ? false : null },
        { reason: `${i.user.username}: ${lock ? 'lock' : 'unlock'}` },
      );
    } catch (err) {
      console.error(err);
      return i.reply({ content: 'ما قدرت أعدّل صلاحيات الروم، تأكد إن عندي Manage Channels وإن رتبتي فوق الرتب المعنية.', flags: MessageFlags.Ephemeral });
    }
    await i.reply(lock ? `🔒 تم قفل ${channel}` : `🔓 تم فتح ${channel}`);
  },
};
