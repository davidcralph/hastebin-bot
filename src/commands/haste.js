exports.run = async (client, msg, args) => {
  const attachment = msg.attachments.first();

  if (!args[0] && !attachment) {
    return msg.channel.send(':x: | I can\'t post nothing to Hastebin!');
  }

  const body = args.join(' ') || await (await fetch(attachment.url)).text();

  const headers = { 'Content-Type': 'text/plain' };
  if (client.config.hastetoken) {
    headers.Authorization = `Bearer ${client.config.hastetoken}`;
  }

  const res = await fetch(`${client.config.hasteurl}/documents`, { method: 'POST', body, headers });
  if (!res.ok) {
    return msg.channel.send(`:x: | Hastebin rejected the upload (HTTP ${res.status})`);
  }

  const { key } = await res.json();
  const url = `${client.config.hasteurl}/${client.config.hastetoken ? 'share/' : ''}${key}`;

  return msg.channel.send(`:white_check_mark: | Posted ${args[0] ? 'text' : 'file'} to Hastebin at this URL: ${url}`);
};
