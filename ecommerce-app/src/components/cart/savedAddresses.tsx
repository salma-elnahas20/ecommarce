"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { getUserAddresses } from "@/actions/address.actions";
import { AddressI } from "@/types/address.type";

type SavedAddressesProps = {
  onSelect: (address: AddressI) => void;
};

export default function SavedAddresses({ onSelect }: SavedAddressesProps) {
  const [addresses, setAddresses] = useState<AddressI[]>([]);

  useEffect(() => {
    getUserAddresses().then(setAddresses);
  }, []);

  return (
    <div className="space-y-2 rounded-xl border border-border p-4">
      <p className="text-sm font-medium">Use a saved address</p>

      {addresses.length === 0 ? (
        <p className="text-xs text-muted-foreground">
          No saved addresses yet.{" "}
          <Link href="/profile" className="text-primary hover:underline">
            Add one from your profile
          </Link>
        </p>
      ) : (
        <div className="flex flex-wrap gap-2">
          {addresses.map((address) => (
            <button
              key={address._id}
              type="button"
              onClick={() => onSelect(address)}
              className="flex cursor-pointer items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-sm transition-colors hover:border-primary hover:text-primary"
            >
              <MapPin className="size-4" />
              {address.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
