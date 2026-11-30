const { SlashCommandBuilder, PermissionFlagsBits, MessageFlags } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('ban')
    .setDescription('حظر عضو من السيرفر')
    .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers)
    .setDMPermission(false)
    .addUserOption((o) => o.setName('user').setDescription('العضو').setRequired(true))
    .addStringOption((o) => o.setName('reason').setDescription('السبب (اختياري)').setMaxLength(200))
    .addIntegerOption((o) => o.setName('delete_days').setDescription('حذف رسائله من آخر كم يوم (0-7)').setMinValue(0).setMaxValue(7)),

  async execute(i) {
    const hidden = MessageFlags.Ephemeral;
    const user = i.options.getUser('user');
    const member = i.options.getMember('user'); // null لو العضو مو موجود بالسيرفر (يتحظر بالآيدي عادي)
    const reason = i.options.getString('reason') || 'بدون سبب';
    const days = i.options.getInteger('delete_days') ?? 0;

    if (user.id === i.user.id) return i.reply({ content: 'ما تقدر تحظر نفسك 😅', flags: hidden });
    if (user.id === i.client.user.id) return i.reply({ content: 'ما أقدر أحظر نفسي 🙂', flags: hidden });

    if (member) {
      // رتبة العضو لازم تكون أقل من رتبتك (إلا لو أنت صاحب السيرفر)
      if (i.guild.ownerId !== i.user.id && member.roles.highest.position >= i.member.roles.highest.position) {
        return i.reply({ content: 'رتبة العضو مثل رتبتك أو أعلى.', flags: hidden });
      }
      if (!member.bannable) return i.reply({ content: 'ما أقدر أحظر هذا العضو (رتبته أعلى مني أو هو صاحب السيرفر).', flags: hidden });
    }

    await i.guild.members.ban(user, { reason: `${i.user.username}: ${reason}`, deleteMessageSeconds: days * 86400 });
    await i.reply(`🔨 تم حظر **${user.username}**. السبب: ${reason}`);
  },
};
