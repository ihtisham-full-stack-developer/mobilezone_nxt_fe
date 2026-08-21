"use client";

import ShopAvatar from "@/components/brand/ShopAvatar";
import { BellIcon, ChevronIcon, MenuIcon, SearchIcon } from "@/components/icons/nav";
import { useShopOwner } from "@/lib/useShopOwner";

type HeaderProps = {
  onMenu: () => void;
};

export default function Header({ onMenu }: HeaderProps) {
  const shop = useShopOwner();
  const shopName = shop?.shop_name ?? "Your shop";
  const username = shop?.username ?? "Owner";

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-mz-border bg-white px-4 lg:px-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenu}
          className="rounded-mz p-2 text-mz-muted hover:bg-mz-bg lg:hidden mz-focus"
          aria-label="Open menu"
        >
          <MenuIcon />
        </button>

        <button
          type="button"
          className="flex items-center gap-2 rounded-mz px-2 py-1.5 text-sm font-medium text-mz-text hover:bg-mz-bg"
        >
          <ShopAvatar src={shop?.shop_picture} name={shopName} size={28} />
          {shopName}
          <ChevronIcon size={16} className="text-mz-muted" />
        </button>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          className="rounded-mz p-2 text-mz-muted hover:bg-mz-bg mz-focus"
          aria-label="Search"
        >
          <SearchIcon />
        </button>
        <button
          type="button"
          className="relative rounded-mz p-2 text-mz-muted hover:bg-mz-bg mz-focus"
          aria-label="Notifications"
        >
          <BellIcon />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-mz-accent" />
        </button>

        <div className="ml-1 flex items-center gap-2.5 border-l border-mz-border pl-3">
          <ShopAvatar src={shop?.shop_picture} name={shopName} size={36} />
          <div className="hidden leading-tight sm:block">
            <p className="text-sm font-medium text-mz-text">{username}</p>
            <p className="text-xs text-mz-muted">{shop?.city ?? "Owner"}</p>
          </div>
        </div>
      </div>
    </header>
  );
}
