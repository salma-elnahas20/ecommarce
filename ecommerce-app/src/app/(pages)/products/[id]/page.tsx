
import { Suspense } from "react";
import ProductDetailsContent from "./ProductDetailsContent";

export default function ProductDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="container mx-auto my-5">
          Loading product...
        </div>
      }
    >
      <ProductDetailsWrapper params={params} />
    </Suspense>
  );
}

async function ProductDetailsWrapper({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return <ProductDetailsContent id={id} />;
}
