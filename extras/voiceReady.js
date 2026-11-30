// بقاء البوت في روم صوتي 24 ساعة — ضع الملف في مجلد events
const { ChannelType } = require('discord.js');
const { joinVoiceChannel, VoiceConnectionStatus, entersState } = require('@discordjs/voice');

const VOICE_CHANNEL_ID = 'ضع-آيدي-الروم-الصوتي-هنا';

function connect(client) {
  const channel = client.channels.cache.get(VOICE_CHANNEL_ID);
  if (!channel || channel.type !== ChannelType.GuildVoice) return console.warn('⚠️ آيدي الروم الصوتي غير صحيح');

  const connection = joinVoiceChannel({
    channelId: channel.id,
    guildId: channel.guild.id,
    adapterCreator: channel.guild.voiceAdapterCreator,
    selfDeaf: true,
  });

  // لو انقطع الاتصال: يحاول يرجع، وإذا ما قدر يعيد الدخول من الصفر
  connection.on(VoiceConnectionStatus.Disconnected, async () => {
    try {
      await Promise.race([
        entersState(connection, VoiceConnectionStatus.Signalling, 5_000),
        entersState(connection, VoiceConnectionStatus.Connecting, 5_000),
      ]);
    } catch {
      connection.destroy();
      setTimeout(() => connect(client), 5_000);
    }
  });
}

module.exports = {
  name: 'ready',
  once: true,
  execute(client) {
    connect(client);
  },
};
