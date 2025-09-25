import { Client, GatewayIntentBits } from 'discord.js';

async function callMemberAddRoute(discordId: string, username: string) {
  try {
    const response = await fetch('http://localhost:3000/api/bot/member_add', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ discordId, username }),
    });

    const result = await response.json();
    console.log('API route response:', result);
  } catch (error) {
    console.error('Error calling member add route:', error);
  }
}

// Initialize the bot as a standalone process
export function initializeBot() {
  const BOT_TOKEN = process.env.BOT_TOKEN || '';

  if (!BOT_TOKEN) {
    console.error('BOT_TOKEN is not set in environment variables');
    return
  }

  const client = new Client({
    intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMembers],
  });

  client.once('clientReady', () => {
    console.log(`Bot is online as ${client.user?.tag}`);
  });

  // Listen for guild member add event
  client.on('guildMemberAdd', async (member) => {
    console.log('New member joined:', member);
    const { username, id: discordId } = member.user;
    
    // Call the API route with Discord ID and username
    await callMemberAddRoute(discordId, username);
  });

  client.login(BOT_TOKEN).catch(error => {
    console.error('Failed to login to Discord:', error);
    return
  });


  return client;
}

// Run the bot if this file is executed directly
if (require.main === module) {
  console.log('Starting bot...');
  initializeBot();
}