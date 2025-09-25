"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";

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
  const uuid = params.uuid as string;

  const [transaction, setTransaction] = useState<TxData | null>(null);
  const [loading, setLoading] = useState(true);
  const [buyerId, setBuyerId] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // For local errors only (validation, etc.)
  const [error, setError] = useState<string | null>(null);

  // Fetch transaction info
  async function fetchTx() {
    setLoading(true);
    const res = await fetch(`/api/forms/${uuid}`);
    if (res.ok) {
      const data = await res.json();
      setTransaction(data.transaction);
    }
    setLoading(false);
  }

  useEffect(() => {
    fetchTx();
    // eslint-disable-next-line
  }, [uuid]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    const res = await fetch(`/api/forms/${uuid}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ buyerId }),
    });

    if (res.ok) {
      // Refetch transaction to get updated status; form will auto-hide if completed
      await fetchTx();
      setBuyerId("");
    } else {
      const err = await res.json();
      setError(
        err.message ||
          "Submission failed. Please check your username and try again.",
      );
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

  if (transaction.status === "COMPLETED") {
    return (
      <div className="flex flex-col items-center min-h-screen px-2 pt-8">
        <Card className="w-full max-w-md shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle className="text-green-500" />
              Form Completed
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-green-700 py-2">
              This transaction form has already been completed by the buyer.
            </div>
            <div className="text-sm text-gray-600 mt-2">
              If you are the buyer, you do not need to fill it out again. If you
              think this is a mistake, please contact support.
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center min-h-screen px-2 pt-4">
      <div className="w-full max-w-lg p-6 space-y-6">
        <div className="mb-4">
          <h1 className="text-2xl font-bold">Deal Confirmation</h1>
          <p className="text-sm text-gray-600 mt-2">
            Please confirm all details before proceeding. You will not be able
            to edit these later.
          </p>
        </div>
        <div className="space-y-2">
          <Label>Seller Discord Username</Label>
          <Input
            value={transaction.seller_id}
            disabled
            className="opacity-70 text-gray-600"
          />
        </div>
        <div className="space-y-2">
          <Label>Product</Label>
          <Input
            value={transaction.product}
            disabled
            className="opacity-70 text-gray-600"
          />
        </div>
        <div className="space-y-2">
          <Label>Price</Label>
          <Input
            value={`Rs. ${transaction.price}`}
            disabled
            className="opacity-70 text-gray-600"
          />
        </div>
        <div className="space-y-2">
          <Label>Total with Commission (1%)</Label>
          <Input
            value={`Rs. ${transaction.price + transaction.commission} (Commission: Rs. ${transaction.commission})`}
            disabled
            className="opacity-70 text-gray-600"
          />
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="buyerId">Your Discord Username</Label>
            <Input
              id="buyerId"
              type="text"
              value={buyerId}
              onChange={(e) => setBuyerId(e.target.value)}
              disabled={submitting}
              required
              autoComplete="off"
              placeholder="shasherazi"
            />
          </div>
          <div className="text-xs text-red-600">
            By clicking "Confirm & Submit", you acknowledge you want to buy the
            above product at this price and accept the commission fee.{" "}
            <b>You CANNOT alter this after submission.</b>
          </div>
          {error && (
            <div className="text-sm text-red-500 font-semibold py-1">
              {error}
            </div>
          )}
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
