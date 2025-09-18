import { useParams } from "next/navigation";

export default function TransactionPlaceholder() {
  const params = useParams();

  return (
    <div className="max-w-lg mx-auto py-16">
      <h1 className="text-2xl font-bold mb-4">
        Transaction page for {params.uuid}
      </h1>
      <p>This page will show the seller’s info and the buyer form soon.</p>
    </div>
  );
}
