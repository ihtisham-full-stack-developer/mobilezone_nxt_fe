import type { AuthResponse, ShopOwner } from "@/types/auth";

const KEY = "mz_session";
const LEGACY_OWNER_KEY = "mz_shop_owner";

type StoredSession = {
  access: string;
  refresh: string;
  shop_owner: ShopOwner;
};

function canUseDom() {
  return typeof window !== "undefined";
}

export function saveAuthResponse(data: AuthResponse) {
  if (!canUseDom() || !data.shop_owner) return;
  const session: StoredSession = {
    access: data.access,
    refresh: data.refresh,
    shop_owner: data.shop_owner,
  };
  localStorage.setItem(KEY, JSON.stringify(session));
  localStorage.removeItem(LEGACY_OWNER_KEY);
}

function readSession(): StoredSession | null {
  if (!canUseDom()) return null;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    return JSON.parse(raw) as StoredSession;
  } catch {
    return null;
  }
}

export function loadShopOwner(): ShopOwner | null {
  const session = readSession();
  if (session?.shop_owner) return session.shop_owner;
  if (!canUseDom()) return null;
  try {
    const raw = localStorage.getItem(LEGACY_OWNER_KEY);
    return raw ? (JSON.parse(raw) as ShopOwner) : null;
  } catch {
    return null;
  }
}

export function getAccessToken() {
  return readSession()?.access ?? null;
}

export function getRefreshToken() {
  return readSession()?.refresh ?? null;
}

export function clearSession() {
  if (!canUseDom()) return;
  localStorage.removeItem(KEY);
  localStorage.removeItem(LEGACY_OWNER_KEY);
}
