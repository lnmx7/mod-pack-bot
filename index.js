require('./env'); // يقرأ .env
const fs = require('fs');
const path = require('path');
const { Client, Collection, GatewayIntentBits, Events, MessageFlags, Options } = require('discord.js');

/* تقليل استهلاك الذاكرة: ما نخزّن إلا اللي يحتاجه البوت فعلاً */
const LEAN = {
  makeCache: Options.cacheWithLimits({ MessageManager: 0, GuildEmojiManager: 0, GuildStickerManager: 0, StageInstanceManager: 0, GuildScheduledEventManager: 0, GuildInviteManager: 0, GuildBanManager: 0, PresenceManager: 0, ReactionManager: 0, ReactionUserManager: 0 }),
  sweepers: { users: { interval: 3600, filter: () => u => u.id !== u.client.user?.id } },
};


const client = new Client({ ...LEAN, intents: [GatewayIntentBits.Guilds] });
client.commands = new Collection();
const cooldowns = new Map(); // "اسم الأمر:المستخدم" -> وقت الانتهاء
setInterval(() => { const now = Date.now(); for (const [k, t] of cooldowns) if (t < now) cooldowns.delete(k); }, 600e3).unref(); // تنظيف الذاكرة

// تحميل كل ملفات الأوامر من مجلد commands
const dir = path.join(__dirname, 'commands');
for (const file of fs.readdirSync(dir).filter((f) => f.endsWith('.js'))) {
  const cmd = require(path.join(dir, file));
  if (cmd.data && cmd.execute) client.commands.set(cmd.data.name, cmd);
}

// تحميل الأحداث الاختيارية من مجلد events (لو موجود) — انقل ملفات extras إليه لتفعيلها
const evDir = path.join(__dirname, 'events');
if (fs.existsSync(evDir)) {
  for (const f of fs.readdirSync(evDir).filter((x) => x.endsWith('.js'))) {
    const e = require(path.join(evDir, f));
    if (e.name && e.execute) client[e.once ? 'once' : 'on'](e.name, (...a) => Promise.resolve(e.execute(...a, client)).catch(console.error));
  }
}

// تسجيل الأوامر في كل سيرفر عند التشغيل (يظهر فوراً)
client.once(Events.ClientReady, async () => {
  const body = client.commands.map((c) => c.data.toJSON());
  for (const guild of client.guilds.cache.values()) await guild.commands.set(body);
  console.log(`✅ ${client.user.tag} — ${body.length} أمر`);
});

// سيرفر جديد ياخذ الأوامر مباشرة بدون إعادة تشغيل
client.on(Events.GuildCreate, (g) => g.commands.set(client.commands.map((c) => c.data.toJSON())).catch(console.error));

// تنفيذ الأوامر مع كولداون ومعالجة الأخطاء
client.on(Events.InteractionCreate, async (i) => {
  if (!i.isChatInputCommand()) return;
  const cmd = client.commands.get(i.commandName);
  if (!cmd) return;

  const key = `${i.commandName}:${i.user.id}`;
  const wait = (cooldowns.get(key) || 0) - Date.now();
  if (wait > 0) {
    return i.reply({ content: `انتظر ${Math.ceil(wait / 1000)}ث قبل استخدام الأمر مرة ثانية.`, flags: MessageFlags.Ephemeral });
  }
  cooldowns.set(key, Date.now() + (cmd.cooldown ?? 3) * 1000); // ثواني — اكتب cooldown: 10 داخل ملف الأمر

  try {
    await cmd.execute(i);
  } catch (err) {
    console.error(err);
    const msg = { content: 'حصل خطأ أثناء تنفيذ الأمر.', flags: MessageFlags.Ephemeral };
    if (i.replied || i.deferred) await i.followUp(msg); else await i.reply(msg);
  }
});

process.on('unhandledRejection', (e) => console.error('unhandledRejection:', e));
client.login(process.env.DISCORD_TOKEN);

/* مثال لملف أمر: commands/ping.js
const { SlashCommandBuilder } = require('discord.js');
module.exports = {
  cooldown: 5,
  data: new SlashCommandBuilder().setName('ping').setDescription('اختبار سرعة البوت'),
  async execute(i) { await i.reply(`Pong! ${i.client.ws.ping}ms`); },
};
*/
