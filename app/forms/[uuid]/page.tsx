"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

interface TxData {
  id: string;
  seller_id: string;
  product: string;
  price: number;
  commission: number;
  status: string;
}

export default function BuyerForm() {
  const params = useParams();
  const router = useRouter();
  const uuid = params.uuid as string;

  const [transaction, setTransaction] = useState<TxData | null>(null);
  const [loading, setLoading] = useState(true);
  const [buyerId, setBuyerId] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Fetch transaction info
  useEffect(() => {
    async function fetchTx() {
      const res = await fetch(`/api/forms/${uuid}`);
      if (res.ok) {
        const data = await res.json();
        setTransaction(data.transaction);
      }
      setLoading(false);
    }
    fetchTx();
  }, [uuid]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    const res = await fetch(`/api/forms/${uuid}`, {
      method: "PATCH", // or POST, but PATCH fits the update pattern
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ buyerId }),
    });
    if (res.ok) {
      alert("Info submitted! You will be added to the Discord channel soon.");
      setBuyerId("");
      // Optionally, redirect or show a thank you page!
    } else {
      alert("Submission failed.");
    }
    setSubmitting(false);
  }

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        Loading…
      </div>
    );
  }
  if (!transaction) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        Transaction not found.
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 px-2">
      <div className="w-full max-w-md bg-white shadow rounded p-6 space-y-5">
        <div className="mb-4">
          <h1 className="text-xl font-bold text-gray-800">Deal Confirmation</h1>
          <p className="text-sm text-gray-500 mt-2">
            Please confirm all details before proceeding. You cannot modify your
            info after submitting.
          </p>
        </div>
        <div>
          <Label>Seller Discord ID</Label>
          <Input
            value={transaction.seller_id}
            readOnly
            className="opacity-70 text-gray-600"
          />
        </div>
        <div>
          <Label>Product/Service</Label>
          <Input
            value={transaction.product}
            readOnly
            className="opacity-70 text-gray-600"
          />
        </div>
        <div>
          <Label>Price</Label>
          <Input
            value={`$${transaction.price}`}
            readOnly
            className="opacity-70 text-gray-600"
          />
        </div>
        <div>
          <Label>Total with Commission (1%)</Label>
          <Input
            value={`$${transaction.price + transaction.commission} (Commission: $${transaction.commission})`}
            readOnly
            className="opacity-70 text-gray-600"
          />
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="buyerId">Your Discord ID</Label>
            <Input
              id="buyerId"
              type="text"
              value={buyerId}
              onChange={(e) => setBuyerId(e.target.value)}
              disabled={submitting}
              required
              autoComplete="off"
              placeholder="e.g., 123456789012345678"
            />
          </div>
          <div className="text-xs text-red-600">
            By clicking "Confirm & Submit", you acknowledge you want to buy the
            above product at this price and accept the commission fee.{" "}
            <b>You CANNOT alter this after submission.</b>
          </div>
          <Button
            type="submit"
            className="w-full"
            disabled={submitting || !buyerId.trim()}
          >
            {submitting ? "Submitting..." : "Confirm & Submit"}
          </Button>
        </form>
      </div>
    </div>
  );
}
