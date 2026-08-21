"use client";

import { useEffect, useState } from "react";
import { loadShopOwner } from "@/lib/session";
import type { ShopOwner } from "@/types/auth";

/** Logged-in shop profile from the last login/signup response. */
export function useShopOwner() {
  const [owner, setOwner] = useState<ShopOwner | null>(null);

  useEffect(() => {
    setOwner(loadShopOwner());
  }, []);

  return owner;
}
