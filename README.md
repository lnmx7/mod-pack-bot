# Moderation & Utility Commands Pack — 10 Slash Commands

> A ready Discord bot project with 10 slash commands in separate files: /ban, /timeout, /clear, /lock, /slowmode and /rollsr for moderation, /announce for announcements, and /avatar, /userinfo and /serverinfo for info. Everything is registered automatically with cooldowns and error handling, you can drop any command by deleting its file, and an extras folder adds auto role and staying in a voice channel.

[🌐 Live page / صفحة المشروع](https://ahmadds.qzz.io/w/mod-pack-bot) · [⬇️ Download / تحميل](https://ahmadds.qzz.io/files/mod_pack_bot.zip)

**Version:** 1.0.0  
**Language:** JavaScript  
`Discord` `Bot` `JavaScript` `Node.js` `Moderation` `Slash Commands` `Utility` `discord.js` `Dark Studio`

## 🚀 Setup
1. Download the project and extract it, then install Node.js (18 or newer) on your PC, or make sure it's on your hosting
2. Create a bot in the Discord Developer Portal and set the token in `DISCORD_TOKEN` (no special intents needed)
3. Invite it to your server with the `bot` and `applications.commands` scopes plus Ban Members, Moderate Members, Manage Messages, Manage Channels, Manage Roles, Send Messages and Embed Links
4. Make sure the bot's role is above the roles it deals with (ban, timeout, role removal)
5. Open a terminal in the project folder, then install the packages with the {{Install packages command}}
6. Start it with the {{Run command}}, and the commands register automatically in every server
7. To remove a command delete its file from the `commands` folder, and to add one put its file there
8. The `extras` folder has auto role and staying in a voice channel, which don't load automatically (auto role needs the Server Members Intent)

```bash
# Install packages command
npm install
# Run command
node index.js
```

## 🚀 طريقة التشغيل
1. نزّل المشروع وفك الضغط عنه، وثبّت Node.js (الإصدار 18 أو أحدث) على جهازك أو تأكد إنه مثبت على الاستضافة
2. أنشئ بوتًا من Discord Developer Portal، وأضف التوكن إلى `DISCORD_TOKEN` (ما يحتاج أي Intent خاص)
3. ادعُ البوت للسيرفر بصلاحيتي `bot` و`applications.commands` مع صلاحيات Ban Members وModerate Members وManage Messages وManage Channels وManage Roles وSend Messages وEmbed Links
4. تأكد إن رتبة البوت أعلى من الرتب اللي بيتعامل معها (حظر، إسكات، مسح رتب)
5. افتح الـ cmd داخل مجلد المشروع، ثم نزّل الحزم عن طريق {{أمر تثبيت الحزم}}
6. شغّل المشروع عن طريق {{أمر التشغيل}}، وتتسجل الأوامر تلقائياً في كل سيرفر
7. لإزالة أي أمر احذف ملفه من مجلد `commands`، ولإضافة أمر جديد ضع ملفه فيه
8. مجلد `extras` فيه الرتبة التلقائية والبقاء في روم صوتي، وما يتحملون تلقائياً (الرتبة التلقائية تحتاج Server Members Intent)

## 📝 بالعربي

**حزمة أوامر الإدارة والأدوات**

مشروع بوت ديسكورد جاهز فيه 10 أوامر سلاش في ملفات منفصلة: /ban و/timeout و/clear و/lock و/slowmode و/rollsr للإدارة، و/announce للإعلانات، و/avatar و/userinfo و/serverinfo للمعلومات. يتسجل كل شي تلقائياً مع كولداون ومعالجة أخطاء، وتقدر تحذف أي أمر ما تبيه بحذف ملفه، مع مجلد إضافات للرتبة التلقائية والبقاء في روم صوتي.

---
Made with ❤️ — more projects at https://ahmadds.qzz.io

📦 [All versions / كل الإصدارات](https://github.com/lnmx7/mod-pack-bot/releases)
