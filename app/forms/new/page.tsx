"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default function SellerNewForm() {
  const [discordId, setDiscordId] = useState("");
  const [product, setProduct] = useState("");
  const [price, setPrice] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const router = useRouter();

  // Calculate commission (1%) and total price
  const parsedPrice = parseInt(price, 10);
  const commission =
    !isNaN(parsedPrice) && parsedPrice > 0
      ? Math.max(Math.floor(parsedPrice * 0.01), 1)
      : 0;
  const total =
    !isNaN(parsedPrice) && parsedPrice > 0 ? parsedPrice + commission : 0;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);

    try {
      const response = await fetch("/api/forms/new", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          discordId,
          product,
          price: parsedPrice,
          commission,
        }),
      });

      if (response.ok) {
        // Replace with router.push to /forms/[uuid] once API returns newly created transaction ID
        alert("Seller info submitted! (see server logs)");
        setDiscordId("");
        setProduct("");
        setPrice("");
      } else {
        alert("Failed to submit. Please try again.");
      }
    } catch (err) {
      alert("Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50 px-2">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Start a New Transaction</CardTitle>
          <p className="text-sm text-gray-500 mt-2">
            Please double-check your product & price. Share the transaction link
            with your buyer once created.
          </p>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="discordId">Your Discord ID</Label>
              <Input
                id="discordId"
                type="text"
                value={discordId}
                onChange={(e) => setDiscordId(e.target.value)}
                autoComplete="off"
                required
                placeholder="e.g., 123456789012345678"
                disabled={submitting}
              />
            </div>
            <div>
              <Label htmlFor="product">Product/Service Description</Label>
              <Input
                id="product"
                type="text"
                value={product}
                onChange={(e) => setProduct(e.target.value)}
                autoComplete="off"
                required
                placeholder="What are you selling?"
                disabled={submitting}
              />
            </div>
            <div>
              <Label htmlFor="price">Price (USD)</Label>
              <Input
                id="price"
                type="number"
                min={1}
                step={1}
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                required
                disabled={submitting}
                placeholder="Amount in USD"
              />
              <small className="block text-xs text-gray-600 mt-1">
                <span>Commission (1%): ${commission}</span>
                <br />
                <span>Total (You will receive): ${parsedPrice || 0}</span>
                <br />
                <span>Total (Buyer pays): ${total}</span>
              </small>
            </div>
          </CardContent>
          <CardFooter>
            <Button
              type="submit"
              className="w-full"
              disabled={
                submitting ||
                !discordId.trim() ||
                !product.trim() ||
                isNaN(parsedPrice) ||
                parsedPrice < 1
              }
            >
              {submitting ? "Submitting..." : "Create Transaction"}
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
