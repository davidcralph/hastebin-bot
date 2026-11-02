# hastebin-bot
An opensource Discord bot that posts data to Hastebin.

## Installation
### Requirements
* [Bun](https://bun.sh) 1.3 or newer
* [Git](https://git-scm.com) (Optional)
### Setup
1. ``git clone https://github.com/davidcralph/hastebin-bot`` (If you don't have Git just go to **Clone or download** and click **Download ZIP**)
2. ``bun install``
3. In the [Discord Developer Portal](https://discord.com/developers/applications), open your bot's **Bot** page and enable **Message Content Intent** (the bot can't log in without it)
4. Rename ``src/config.example.json`` to ``src/config.json`` and fill in your Discord bot token (optionally with a different prefix)
5. Choose a Hastebin host:
   * **hastebin.com** needs a token: generate one from the [Hastebin documentation](https://toptal.com/developers/hastebin/documentation) and set it as ``hastetoken``. Links use ``/share/<key>``
   * **Self-hosted** [haste-server](https://github.com/toptal/haste-server): set ``hasteurl`` to your instance and leave ``hastetoken`` empty. Links use ``/<key>``
6. ``bun start``
7. Have fun!

## License
[MIT](LICENSE)
