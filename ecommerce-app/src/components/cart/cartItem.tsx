import Image from "next/image";
import Link from "next/link";
import { ImageIcon, Minus, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import { CartItemI } from "@/types/cart.type";

const quantityButtonDisabledStyles =
  "disabled:pointer-events-auto disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground disabled:opacity-100 disabled:hover:bg-muted disabled:hover:text-muted-foreground";

type CartItemProps = {
  item: CartItemI;
  isBusy: boolean;
  onUpdateCount: (productId: string, count: number) => void;
  onRemove: (productId: string, title: string) => void;
};

export default function CartItem({ item, isBusy, onUpdateCount, onRemove }: CartItemProps) {
  return (
    <Card className="rounded-2xl py-0 shadow-sm">
      <CardContent className="flex flex-col gap-4 p-5 sm:flex-row">
        <Link
          href={`/products/${item.product._id}`}
          className="relative flex size-28 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-muted text-muted-foreground"
        >
          {item.product.imageCover ? (
            <Image
              src={item.product.imageCover}
              alt={item.product.title}
              fill
              sizes="112px"
              className="object-cover"
            />
          ) : (
            <ImageIcon className="size-8" />
          )}
        </Link>

        <div className="flex-1 space-y-3">
          <div>
            <h2 className="text-lg font-semibold">{item.product.title}</h2>
            <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
              <span className="rounded-full bg-primary/10 px-3 py-0.5 text-primary">
                {item.product.category.name}
              </span>
              <span>SKU: {item.product._id.slice(-6).toUpperCase()}</span>
            </div>
          </div>

          <p className="font-bold text-primary">
            {item.price} EGP{" "}
            <span className="text-sm font-normal text-muted-foreground">per unit</span>
          </p>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 rounded-lg border border-input p-1">
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label="Decrease quantity"
                className={quantityButtonDisabledStyles}
                disabled={item.count <= 1 || isBusy}
                onClick={() => onUpdateCount(item.product._id, item.count - 1)}
              >
                <Minus />
              </Button>
              <span className="min-w-6 text-center font-medium">{item.count}</span>
              <Button
                size="icon-sm"
                aria-label="Increase quantity"
                className={quantityButtonDisabledStyles}
                disabled={item.count >= item.product.quantity || isBusy}
                onClick={() => onUpdateCount(item.product._id, item.count + 1)}
              >
                <Plus />
              </Button>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-xs text-muted-foreground">Total</p>
                <p className="text-xl font-bold">
                  {item.count * item.price}{" "}
                  <span className="text-sm font-normal text-muted-foreground">EGP</span>
                </p>
              </div>
              <Button
                variant="destructive"
                size="icon-lg"
                aria-label={`Remove ${item.product.title}`}
                disabled={isBusy}
                onClick={() => onRemove(item.product._id, item.product.title)}
              >
                {isBusy ? <Spinner /> : <Trash2 />}
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
