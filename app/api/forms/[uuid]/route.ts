import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@/generated/client";

const prisma = new PrismaClient();

export async function GET(
  req: NextRequest,
  { params }: { params: { uuid: string } }
) {
  try {
    const tx = await prisma.transation.findUnique({
      where: { id: params.uuid },
    });

    if (!tx) {
      return NextResponse.json({ message: "Transaction not found." }, { status: 404 });
    }

    return NextResponse.json({ transaction: tx });
  } catch (err) {
    return NextResponse.json({ message: "Server error." }, { status: 500 });
  }
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: { uuid: string } }
) {
  try {
    const { uuid } = await params;
    const { buyerId } = await req.json();
    if (!buyerId) {
      return NextResponse.json({ message: "Missing buyerId." }, { status: 400 });
    }

    // Make sure the transaction exists and is not already completed
    const tx = await prisma.transation.findUnique({
      where: { id: uuid },
    });
    if (!tx) {
      return NextResponse.json({ message: "Transaction not found." }, { status: 404 });
    }
    if (tx.buyer_id) {
      return NextResponse.json({ message: "Buyer already submitted." }, { status: 400 });
    }
    // Update transaction with buyer ID and status
    await prisma.transation.update({
      where: { id: params.uuid },
      data: {
        buyer_id: buyerId,
        status: "COMPLETED", // Or use a status like 'AWAITING_ESCROW' if you want an extra step!
      },
    });

    return NextResponse.json({ message: "Buyer info saved." });
  } catch (err) {
    return NextResponse.json({ message: "Server error." }, { status: 500 });
  }
}
