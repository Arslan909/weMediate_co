import { PrismaClient } from '@/generated/client';

const prisma = new PrismaClient();

// Function to find transaction ID by Discord ID
export async function findTransactionIdByDiscordId(discordId: string): Promise<string | null> {
  try {
    const client = await prisma.client.findFirst({
      where: {
        discord_id: discordId,
      },
      select: {
        transaction_id: true,
      },
    });

    return client?.transaction_id || null;
  } catch (error) {
    console.error('Error finding transaction ID by Discord ID:', error);
    return null;
  }
}