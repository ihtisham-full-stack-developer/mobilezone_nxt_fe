"use client";

import type { FormEvent } from "react";
import PageHeader from "@/components/layout/PageHeader";
import { MailIcon, PinIcon, ShopIcon, UserIcon } from "@/components/icons";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import { notify } from "@/lib/notify";
import { useShopOwner } from "@/lib/useShopOwner";

export default function SettingsPage() {
  const shop = useShopOwner();

  function onSaveShop(event: FormEvent) {
    event.preventDefault();
    notify.success("Shop profile saved (UI only for now).");
  }

  function onSaveAccount(event: FormEvent) {
    event.preventDefault();
    notify.success("Account settings saved (UI only for now).");
  }

  if (!shop) {
    return (
      <div>
        <PageHeader title="Settings" subtitle="Shop profile and account" />
      </div>
    );
  }

  return (
    <div>
      <PageHeader title="Settings" subtitle="Shop profile and account" />

      <div className="grid gap-4 xl:grid-cols-2">
        <Card>
          <h2 className="mb-4 text-base font-semibold">Shop profile</h2>
          <form className="space-y-4" onSubmit={onSaveShop}>
            <Input name="shopName" label="Shop name" defaultValue={shop.shop_name} leftIcon={<ShopIcon />} />
            <Input name="city" label="City" defaultValue={shop.city} leftIcon={<PinIcon />} />
            <Textarea name="address" label="Shop address" defaultValue={shop.shop_address} />
            <Button type="submit">Save shop</Button>
          </form>
        </Card>

        <Card>
          <h2 className="mb-4 text-base font-semibold">Account</h2>
          <form className="space-y-4" onSubmit={onSaveAccount}>
            <Input name="owner" label="Username" defaultValue={shop.username} leftIcon={<UserIcon />} />
            <Input name="email" label="Email" defaultValue={shop.email} leftIcon={<MailIcon />} />
            <Input name="password" label="New password" type="password" placeholder="Leave blank to keep current" />
            <Button type="submit">Save account</Button>
          </form>
        </Card>
      </div>
    </div>
  );
}
