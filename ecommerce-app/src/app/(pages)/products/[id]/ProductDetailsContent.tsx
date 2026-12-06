
import { getProductDetails } from "@/services/products.services";
import { ProductDetailsI } from "@/types/productDetails.type";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { RotateCcw, ShieldCheck, Star, Truck } from "lucide-react";
import { notFound } from "next/navigation";
import ProductGallery from "@/components/products/ProductGallery";
import ProductActions from "@/components/products/ProductActions";

export default async function ProductDetailsContent({
  id,
}: {
  id: string;
}) {
  const response = await getProductDetails(id);
  const product: ProductDetailsI = response.data;

  if (!product) notFound();

  const finalPrice = product.priceAfterDiscount ?? product.price;

  return (
    <div className="container mx-auto my-5">
      <div className="bread-crumb mb-5">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Home</BreadcrumbLink>
            </BreadcrumbItem>

            <BreadcrumbSeparator />

            <BreadcrumbItem>
              <BreadcrumbLink href="/products">Products</BreadcrumbLink>
            </BreadcrumbItem>

            <BreadcrumbSeparator />

            <BreadcrumbItem className="font-black">
              <BreadcrumbPage>{product.title}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>

      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-12 lg:col-span-4">
          <ProductGallery
            images={product.images}
            title={product.title}
          />
        </div>

        <div className="col-span-12 lg:col-span-8">
          <Card className="gap-0 rounded-2xl py-0 shadow-sm">
            <CardContent className="space-y-5 p-5 sm:p-7">

              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                  {product.category.name}
                </span>

                <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
                  {product.brand.name}
                </span>
              </div>

              <div className="space-y-2">
                <h1 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
                  {product.title}
                </h1>

                <div className="flex flex-wrap items-center gap-2 text-sm">
                  <div
                    className="flex items-center text-amber-500"
                    aria-label={`${product.ratingsAverage} out of 5 stars`}
                  >
                    {[0, 1, 2, 3, 4].map((star) => (
                      <Star
                        key={star}
                        className={`size-4 ${
                          star < Math.round(product.ratingsAverage)
                            ? "fill-current"
                            : ""
                        }`}
                      />
                    ))}
                  </div>

                  <span className="font-medium">
                    {product.ratingsAverage.toFixed(1)}
                  </span>

                  <span className="text-muted-foreground">
                    ({product.ratingsQuantity} reviews)
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <p className="font-heading text-3xl font-bold">
                  {finalPrice}{" "}
                  <span className="text-xl">EGP</span>
                </p>

                {product.priceAfterDiscount != null &&
                  product.priceAfterDiscount < product.price && (
                    <p className="text-lg text-muted-foreground line-through">
                      {product.price} EGP
                    </p>
                  )}
              </div>

              <div>
                <span
                  className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium ${
                    product.quantity > 0
                      ? "bg-primary/10 text-primary"
                      : "bg-destructive/10 text-destructive"
                  }`}
                >
                  <span
                    className={`size-2 rounded-full ${
                      product.quantity > 0
                        ? "bg-primary"
                        : "bg-destructive"
                    }`}
                  />

                  {product.quantity > 0 ? "In Stock" : "Out of Stock"}
                </span>
              </div>

              <Separator />

              <p className="text-sm leading-6 text-muted-foreground">
                Material Polyester Blend
                <span className="mx-2 text-border">|</span>
                Colour Name Beige
                <span className="mx-2 text-border">|</span>
                Department Women
              </p>

              <p className="text-sm leading-6 text-muted-foreground">
                {product.description}
              </p>

              <ProductActions
                productId={product._id}
                price={finalPrice}
                quantity={product.quantity}
              />

              <Separator />

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="flex items-center gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Truck className="size-5" />
                  </span>

                  <div>
                    <p className="text-sm font-medium">Free Delivery</p>
                    <p className="text-xs text-muted-foreground">
                      Orders over $50
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <RotateCcw className="size-5" />
                  </span>

                  <div>
                    <p className="text-sm font-medium">30 Days Return</p>
                    <p className="text-xs text-muted-foreground">
                      Money back
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <ShieldCheck className="size-5" />
                  </span>

                  <div>
                    <p className="text-sm font-medium">Secure Payment</p>
                    <p className="text-xs text-muted-foreground">
                      100% Protected
                    </p>
                  </div>
                </div>
              </div>

            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
