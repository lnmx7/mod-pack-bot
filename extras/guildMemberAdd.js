// رتبة تلقائية للأعضاء الجدد — ضع الملف في مجلد events
const ROLE_ID = 'ضع-آيدي-الرتبة-هنا';
const GIVE_TO_BOTS = false; // true = البوتات تاخذ الرتبة أيضاً

module.exports = {
  name: 'guildMemberAdd',
  async execute(member) {
    if (member.user.bot && !GIVE_TO_BOTS) return;

    const role = member.guild.roles.cache.get(ROLE_ID);
    if (!role) return console.warn(`⚠️ الرتبة ${ROLE_ID} مو موجودة في ${member.guild.name}`);
    // editable = البوت يملك Manage Roles ورتبته أعلى من هذي الرتبة
    if (!role.editable) return console.warn('⚠️ لازم تكون رتبة البوت أعلى من رتبة الأوتورول وعنده Manage Roles');

    await member.roles.add(role, 'رتبة تلقائية عند الدخول').catch(console.error);
  },
};
