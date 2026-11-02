const { EmbedBuilder } = require('discord.js');

exports.run = (_client, msg) => {
  const embed = new EmbedBuilder()
    .setTitle('Commands:')
    .addFields(
      { name: 'help', value: 'Returns this message.' },
      { name: 'ping', value: 'Pong! Returns the bot\'s ping.' },
      { name: 'stats', value: 'Get the bot stats.' },
      { name: 'haste <text>', value: 'Upload text to Hastebin.' }
    )
    .setFooter({ text: 'Made by davidcralph | https://github.com/davidcralph/hastebin-bot' });

  return msg.channel.send({ embeds: [embed] });
};
