const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('avatar')
    .setDescription('عرض صورة عضو بحجم كبير')
    .addUserOption((o) => o.setName('user').setDescription('العضو (افتراضياً أنت)')),

  async execute(i) {
    const picked = i.options.getUser('user');
    const user = picked || i.user;
    const member = picked ? i.options.getMember('user') : i.member; // يكون null لو العضو مو بالسيرفر

    const globalUrl = user.displayAvatarURL({ size: 1024 });
    const serverUrl = member?.displayAvatarURL({ size: 1024 }) || globalUrl; // صورة السيرفر لو عنده وحدة
    const link = (ext) => `[${ext.toUpperCase()}](${user.displayAvatarURL({ extension: ext, forceStatic: true, size: 1024 })})`;

    const embed = new EmbedBuilder()
      .setColor(0x2b2d31)
      .setAuthor({ name: user.username, iconURL: globalUrl })
      .setTitle('🖼️ صورة العضو')
      .setDescription(`${link('png')} • ${link('jpg')} • ${link('webp')}`)
      .setImage(serverUrl);
    if (serverUrl !== globalUrl) embed.addFields({ name: 'الصورة العامة', value: `[فتح](${globalUrl})` });

    await i.reply({ embeds: [embed] });
  },
};
