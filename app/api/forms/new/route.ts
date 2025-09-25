import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@/generated/client";

const prisma = new PrismaClient();

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { discordId, product, price, commission } = body;

    if (
      !discordId ||
      !product ||
      typeof price !== "number" ||
      typeof commission !== "number" ||
      price < 1 ||
      commission < 0
    ) {
      return NextResponse.json(
        { message: "Invalid input." },
        { status: 400 }
      );
    }

    const newTx = await prisma.transation.create({
      data: {
        seller_id: discordId,
        product,
        price,
        commission,
        status: "AWAITING_BUYER",
      },
    });

    // Create client entry for the seller
    await prisma.client.create({
      data: {
        discord_id: discordId,
        transaction_id: newTx.id,
      },
    });

    return NextResponse.json({
      message: "Transaction created.",
      id: newTx.id,
    });
  } catch (err) {
    console.error("Error creating transaction:", err);
    return NextResponse.json(
      { message: "Internal server error." },
      { status: 500 }
    );
  }
}
