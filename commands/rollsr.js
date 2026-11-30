const {
  SlashCommandBuilder, PermissionFlagsBits, ActionRowBuilder, ButtonBuilder,
  ButtonStyle, ComponentType, MessageFlags,
} = require('discord.js');

module.exports = {
  cooldown: 5,
  data: new SlashCommandBuilder()
    .setName('rollsr')
    .setDescription('مسح جميع رتب عضو')
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageRoles)
    .setDMPermission(false)
    .addUserOption((o) => o.setName('user').setDescription('العضو').setRequired(true))
    .addStringOption((o) => o.setName('reason').setDescription('السبب (اختياري)').setMaxLength(200)),

  async execute(i) {
    const hidden = MessageFlags.Ephemeral;
    const member = i.options.getMember('user');
    const reason = i.options.getString('reason') || 'بدون سبب';
    const isOwner = i.guild.ownerId === i.user.id;

    if (!member) return i.reply({ content: 'العضو مو موجود بالسيرفر.', flags: hidden });
    if (member.id === i.guild.ownerId) return i.reply({ content: 'ما أقدر أعدّل رتب صاحب السيرفر.', flags: hidden });
    if (!isOwner && member.roles.highest.position >= i.member.roles.highest.position) {
      return i.reply({ content: 'رتبة العضو مثل رتبتك أو أعلى.', flags: hidden });
    }

    // الرتب اللي ينفع تنمسح: مو @everyone، مو رتب البوتات/الاشتراكات (managed)،
    // ورتبة البوت فوقها (editable)، ورتبتك فوقها (إلا لو أنت صاحب السيرفر)
    const removable = member.roles.cache.filter((r) => (
      r.id !== i.guild.id && !r.managed && r.editable
      && (isOwner || r.position < i.member.roles.highest.position)
    ));
    if (!removable.size) return i.reply({ content: 'ما في رتب أقدر أمسحها من هذا العضو.', flags: hidden });
    const skipped = member.roles.cache.size - 1 - removable.size;

    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder().setCustomId('yes').setLabel('تأكيد المسح').setStyle(ButtonStyle.Danger),
      new ButtonBuilder().setCustomId('no').setLabel('إلغاء').setStyle(ButtonStyle.Secondary),
    );
    await i.reply({
      content: `⚠️ راح تنمسح **${removable.size}** رتبة من ${member}${skipped > 0 ? ` (وتنتجاهل ${skipped} ما أقدر أمسحها)` : ''}. تأكد؟`,
      components: [row],
      flags: hidden,
    });
    const msg = await i.fetchReply();

    const btn = await msg.awaitMessageComponent({
      componentType: ComponentType.Button,
      filter: (b) => b.user.id === i.user.id,
      time: 30_000,
    }).catch(() => null);

    if (!btn) return i.editReply({ content: '⏱️ انتهى الوقت، ما تم مسح شي.', components: [] });
    if (btn.customId === 'no') return btn.update({ content: 'تم الإلغاء.', components: [] });

    await btn.deferUpdate();
    try {
      await member.roles.remove(removable, `${i.user.username}: ${reason}`);
    } catch (err) {
      console.error(err);
      return i.editReply({ content: 'صار خطأ أثناء المسح، تأكد إن رتبة البوت أعلى من رتب العضو وعنده Manage Roles.', components: [] });
    }
    // نحفظ أسماء الرتب بالرد عشان تقدر ترجعها يدوياً لو غلطت
    const names = removable.map((r) => r.name).join('، ').slice(0, 1500);
    await i.editReply({ content: `🧹 تم مسح ${removable.size} رتبة من ${member}:\n${names}`, components: [] });
  },
};
