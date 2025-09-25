import { ChannelType, Client, GatewayIntentBits, PermissionFlagsBits } from 'discord.js';

export async function addUserToTransactionChannel(discordId: string, transactionId: string) {
  const BOT_TOKEN = process.env.BOT_TOKEN || '';
  const GUILD_ID = process.env.GUILD_ID || '';

  const client = new Client({
    intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMembers],
  });

  try {
    await client.login(BOT_TOKEN);

    const guild = client.guilds.cache.get(GUILD_ID);
    if (!guild) throw new Error(`Server with ID ${GUILD_ID} not found`);

    const channelName = `form-${transactionId}`;
    let channel = guild.channels.cache.find(c => c.name === channelName);

    if (!channel) {
      channel = await guild.channels.create({
        name: channelName,
        type: ChannelType.GuildText,
        permissionOverwrites: [
          {
            id: guild.id,
            deny: [PermissionFlagsBits.ViewChannel],
          },
        ],
      });
      console.log(`Created channel: ${channelName}`);
    }

    console.log(`Created/Found channel ${channelName}`);

    return { success: true, channelName, channelId: channel.id };

  } catch (error: any) {
    console.error('❌ Error in addUserToTransactionChannel:', error.message);
    return { success: false, error: error.message };
  } finally {
    await client.destroy().catch(console.error);
  }
}