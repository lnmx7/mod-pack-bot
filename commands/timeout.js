const { SlashCommandBuilder, PermissionFlagsBits, MessageFlags } = require('discord.js');

// المدد الجاهزة بالدقايق (عدّلها زي ما تبي — أقصى مدة 28 يوم = 40320 دقيقة)
const DURATIONS = { 5: '5 دقايق', 10: '10 دقايق', 60: 'ساعة', 1440: 'يوم', 10080: 'أسبوع' };

module.exports = {
  data: new SlashCommandBuilder()
    .setName('timeout')
    .setDescription('إسكات عضو مؤقتاً (أو رفع الإسكات)')
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers)
    .setDMPermission(false)
    .addUserOption((o) => o.setName('user').setDescription('العضو').setRequired(true))
    .addIntegerOption((o) => o.setName('duration').setDescription('المدة').setRequired(true).addChoices(
      { name: 'رفع الإسكات', value: 0 },
      ...Object.entries(DURATIONS).map(([value, name]) => ({ name, value: Number(value) })),
    ))
    .addStringOption((o) => o.setName('reason').setDescription('السبب (اختياري)').setMaxLength(200)),

  async execute(i) {
    const hidden = MessageFlags.Ephemeral;
    const member = i.options.getMember('user');
    const minutes = i.options.getInteger('duration');
    const reason = i.options.getString('reason') || 'بدون سبب';

    if (!member) return i.reply({ content: 'العضو مو موجود بالسيرفر.', flags: hidden });
    if (member.id === i.user.id) return i.reply({ content: 'ما تقدر تسكّت نفسك 😅', flags: hidden });
    // رتبة العضو لازم تكون أقل من رتبتك (إلا لو أنت صاحب السيرفر)
    if (i.guild.ownerId !== i.user.id && member.roles.highest.position >= i.member.roles.highest.position) {
      return i.reply({ content: 'رتبة العضو مثل رتبتك أو أعلى.', flags: hidden });
    }
    // ما يسكّت صاحب السيرفر ولا الأدمن ولا اللي رتبته أعلى من رتبة البوت
    if (!member.moderatable) return i.reply({ content: 'ما أقدر أسكّت هذا العضو (رتبته أعلى مني أو هو صاحب السيرفر أو أدمن).', flags: hidden });

    await member.timeout(minutes ? minutes * 60_000 : null, `${i.user.username}: ${reason}`); // null = رفع الإسكات
    await i.reply(minutes
      ? `🔇 تم إسكات ${member} لمدة ${DURATIONS[minutes]}. السبب: ${reason}`
      : `🔊 تم رفع الإسكات عن ${member}`);
  },
};
