import { NextRequest, NextResponse } from 'next/server';
import { findTransactionIdByDiscordId } from '@/lib/bot/db';
import { addUserToTransactionChannel } from '@/lib/bot/bot_actions';

export async function POST(request: NextRequest) {
  try {
    const { discordId, username } = await request.json();

    if (!discordId) {
      return NextResponse.json({ error: 'Discord ID is required' }, { status: 400 });
    }
    if (!username) {
      return NextResponse.json({ error: 'Discord username is required' }, { status: 400 });
    }

    // Validate user against database using Discord ID
    const transactionId = await findTransactionIdByDiscordId(username);

    if (!transactionId) {
      console.log(`User ${username} not found in clients table`);
      return NextResponse.json({ error: 'User not found in clients table' }, { status: 404 });
    }

    // Call bot action function with discordId and transactionId
    const result = await addUserToTransactionChannel(username, transactionId);

    if (result.success) {
      return NextResponse.json({ 
        message: `Success: Channel created for user ${username}`,
        channelName: result.channelName,
        channelId: result.channelId
      });
    } else {
      return NextResponse.json({ error: result.error }, { status: 500 });
    }
  } catch (error) {
    console.error('Error in guild member add route:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}