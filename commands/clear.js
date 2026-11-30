const { SlashCommandBuilder, PermissionFlagsBits, MessageFlags } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('clear')
    .setDescription('حذف عدد من الرسائل')
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages)
    .addIntegerOption((o) => o.setName('amount').setDescription('العدد (1-100)').setRequired(true).setMinValue(1).setMaxValue(100))
    .addUserOption((o) => o.setName('user').setDescription('حذف رسائل عضو محدد فقط')),

  async execute(i) {
    const me = i.guild.members.me;
    if (!me.permissionsIn(i.channel).has(PermissionFlagsBits.ManageMessages)) {
      return i.reply({ content: 'ما عندي صلاحية Manage Messages في هذا الروم.', flags: MessageFlags.Ephemeral });
    }
    const amount = i.options.getInteger('amount');
    const user = i.options.getUser('user');
    await i.deferReply({ flags: MessageFlags.Ephemeral });

    let msgs = await i.channel.messages.fetch({ limit: 100 });
    if (user) msgs = msgs.filter((m) => m.author.id === user.id);
    const list = [...msgs.values()].slice(0, amount);

    // true = تجاهل الرسائل الأقدم من 14 يوم (ديسكورد ما يسمح بحذفها بالجملة)
    const deleted = await i.channel.bulkDelete(list, true);
    await i.editReply(`🧹 تم حذف ${deleted.size} رسالة${user ? ` من ${user}` : ''}`);
  },
};
