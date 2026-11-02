const { readdirSync } = require('fs');
const path = require('path');

const { Client, Collection, GatewayIntentBits, Partials } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.DirectMessages
  ],
  partials: [Partials.Channel],
  allowedMentions: { parse: [] }
});

readdirSync(path.join(__dirname, 'events')).forEach(file => {
  let eventName = file.split('.')[0];
  const event = require(`./events/${file}`);
  console.log(`Loading ${eventName}.js!`);
  client.on(eventName, event.bind(null, client));
});

client.config = require('./config.json');
client.commands = new Collection();

readdirSync(path.join(__dirname, 'commands')).forEach(file => {
  let commandName = file.split('.')[0];
  console.log(`Loading ${commandName}.js!`);
  client.commands.set(commandName, require(`./commands/${file}`));
});

client.login(client.config.token);
