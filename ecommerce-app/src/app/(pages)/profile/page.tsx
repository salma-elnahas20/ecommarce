"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signOut, useSession } from "next-auth/react";
import { toast } from "sonner";
import { MapPin, Trash2, User } from "lucide-react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import {
  addressSchema,
  AddressSchemaType,
  profileSchema,
  ProfileSchemaType,
} from "@/lib/schemas/profile.schema";
import { updateUserData, verifyUserToken } from "@/services/auth.services";
import { addUserAddress, getUserAddresses, removeUserAddress } from "@/actions/address.actions";
import { AddressI } from "@/types/address.type";

const profileFields = [
  { name: "name", label: "Name", type: "text", autoComplete: "name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "phone", label: "Phone", type: "tel", autoComplete: "tel" },
] as const;

const addressFields = [
  { name: "name", label: "Address Name", placeholder: "e.g. Home, Work" },
  { name: "city", label: "City", placeholder: "e.g. Cairo" },
  { name: "details", label: "Street Address", placeholder: "Street, building, floor, apartment" },
  { name: "phone", label: "Phone", placeholder: "01xxxxxxxxx" },
] as const;

export default function ProfilePage() {
  const { data: session, status, update } = useSession();
  const [addresses, setAddresses] = useState<AddressI[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [removingId, setRemovingId] = useState<string | null>(null);

  const profileForm = useForm<ProfileSchemaType>({
    mode: "all",
    resolver: zodResolver(profileSchema),
    defaultValues: { name: "", email: "", phone: "" },
  });

  const addressForm = useForm<AddressSchemaType>({
    mode: "all",
    resolver: zodResolver(addressSchema),
    defaultValues: { name: "", city: "", details: "", phone: "" },
  });

  async function getAddresses() {
    try {
      const response = await getUserAddresses();
      setAddresses(response);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  }

  async function checkToken() {
    const { ok } = await verifyUserToken();

    if (!ok) {
      toast.error("Your session expired, please sign in again");
      await signOut({ callbackUrl: "/login" });
    }
  }

  useEffect(() => {
    if (status === "authenticated") {
      checkToken();
      getAddresses();
      profileForm.reset({
        name: session?.user?.name ?? "",
        email: session?.user?.email ?? "",
        phone: "",
      });
    }
  }, [status]);

  async function handleUpdateProfile(values: ProfileSchemaType) {
    const result = await updateUserData(values);

    if (!result.ok) {
      toast.error(result.message);
      return;
    }

    await update({ name: values.name, email: values.email });
    toast.success("Your data has been updated");
  }

  async function handleAddAddress(values: AddressSchemaType) {
    const result = await addUserAddress(values);

    if (!result.ok) {
      toast.error(result.message);
      return;
    }

    toast.success("Address added");
    addressForm.reset();
    await getAddresses();
  }

  async function handleRemoveAddress(addressId: string) {
    setRemovingId(addressId);
    const ok = await removeUserAddress(addressId);
    setRemovingId(null);

    if (!ok) {
      toast.error("Couldn't remove the address");
      return;
    }

    toast.success("Address removed");
    await getAddresses();
  }

  if (isLoading) {
    return (
      <div className="flex h-screen flex-col items-center justify-center gap-4">
        <h2 className="text-6xl font-black">Loading .......</h2>
        <Spinner className="size-7" />
      </div>
    );
  }

  return (
    <div className="container mx-auto my-6 space-y-6 px-4">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage className="font-bold">My Profile</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="flex items-center gap-3">
        <span className="flex size-11 items-center justify-center rounded-xl bg-primary text-primary-foreground">
          <User className="size-6" />
        </span>
        <h1 className="font-heading text-3xl font-bold">My Profile</h1>
      </div>

      <div className="grid grid-cols-12 gap-6">
        <Card className="col-span-12 rounded-2xl py-0 shadow-sm lg:col-span-5">
          <CardContent className="space-y-5 p-6">
            <h2 className="text-lg font-bold">Account Details</h2>

            <form onSubmit={profileForm.handleSubmit(handleUpdateProfile)} className="space-y-5">
              {profileFields.map((item) => (
                <Controller
                  key={item.name}
                  name={item.name}
                  control={profileForm.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor={`profile-${field.name}`}>{item.label}</FieldLabel>
                      <Input
                        {...field}
                        id={`profile-${field.name}`}
                        type={item.type}
                        autoComplete={item.autoComplete}
                        aria-invalid={fieldState.invalid}
                        className="h-12"
                      />
                      {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                    </Field>
                  )}
                />
              ))}

              <Button type="submit" size="lg" className="h-12 w-full" disabled={profileForm.formState.isSubmitting}>
                {profileForm.formState.isSubmitting && <Spinner />}
                Save Changes
              </Button>
            </form>

            <Link href="/changepassword" className="block text-center text-sm text-primary hover:underline">
              Change password
            </Link>
          </CardContent>
        </Card>

        <div className="col-span-12 space-y-6 lg:col-span-7">
          <Card className="rounded-2xl py-0 shadow-sm">
            <CardContent className="space-y-4 p-6">
              <h2 className="text-lg font-bold">Saved Addresses</h2>

              {addresses.length === 0 ? (
                <p className="text-sm text-muted-foreground">You have no saved addresses yet.</p>
              ) : (
                <ul className="space-y-3">
                  {addresses.map((address) => (
                    <li
                      key={address._id}
                      className="flex items-start justify-between gap-3 rounded-xl border border-border p-4"
                    >
                      <div className="flex gap-3">
                        <MapPin className="mt-0.5 size-5 shrink-0 text-primary" />
                        <div className="text-sm">
                          <p className="font-semibold">{address.name}</p>
                          <p className="text-muted-foreground">
                            {address.details}, {address.city}
                          </p>
                          <p className="text-muted-foreground">{address.phone}</p>
                        </div>
                      </div>
                      <Button
                        type="button"
                        variant="destructive"
                        size="icon-sm"
                        aria-label={`Remove ${address.name}`}
                        disabled={removingId === address._id}
                        onClick={() => handleRemoveAddress(address._id)}
                      >
                        {removingId === address._id ? <Spinner /> : <Trash2 />}
                      </Button>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>

          <Card className="rounded-2xl py-0 shadow-sm">
            <CardContent className="space-y-5 p-6">
              <h2 className="text-lg font-bold">Add a New Address</h2>

              <form onSubmit={addressForm.handleSubmit(handleAddAddress)} className="space-y-5">
                {addressFields.map((item) => (
                  <Controller
                    key={item.name}
                    name={item.name}
                    control={addressForm.control}
                    render={({ field, fieldState }) => (
                      <Field data-invalid={fieldState.invalid}>
                        <FieldLabel htmlFor={`address-${field.name}`}>{item.label}</FieldLabel>
                        <Input
                          {...field}
                          id={`address-${field.name}`}
                          aria-invalid={fieldState.invalid}
                          placeholder={item.placeholder}
                          className="h-12"
                        />
                        {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                      </Field>
                    )}
                  />
                ))}

                <Button type="submit" size="lg" className="h-12 w-full" disabled={addressForm.formState.isSubmitting}>
                  {addressForm.formState.isSubmitting && <Spinner />}
                  Add Address
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
