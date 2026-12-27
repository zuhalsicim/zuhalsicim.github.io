// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

export const BADGE_IDS = [
  "streamliner",
  "beat-ai",
  "sculptor",
  "precision",
  "bug-hunter",
  "cliff-finder",
  "qec-decoder",
] as const;

export type BadgeId = (typeof BADGE_IDS)[number];

const STORAGE_KEY = "playground-badges-v1";
const VALID_SET = new Set<string>(BADGE_IDS);
const EMPTY_BADGES: readonly BadgeId[] = [];

let cachedRaw: string | null | undefined;
let cachedList: readonly BadgeId[] = EMPTY_BADGES;
const listeners = new Set<() => void>();

function parseBadges(raw: string | null): readonly BadgeId[] {
  if (!raw) return EMPTY_BADGES;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return EMPTY_BADGES;
    const seen = new Set<BadgeId>();
    for (const item of parsed) {
      if (typeof item === "string" && VALID_SET.has(item)) {
        seen.add(item as BadgeId);
      }
    }
    const ordered = BADGE_IDS.filter((id) => seen.has(id));
    return ordered.length === 0 ? EMPTY_BADGES : ordered;
  } catch {
    return EMPTY_BADGES;
  }
}

export function getBadgesSnapshot(): readonly BadgeId[] {
  if (typeof window === "undefined") return EMPTY_BADGES;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedList;
    cachedRaw = raw;
    cachedList = parseBadges(raw);
    return cachedList;
  } catch {
    return EMPTY_BADGES;
  }
}

export function getServerBadgesSnapshot(): readonly BadgeId[] {
  return EMPTY_BADGES;
}

export function subscribeBadges(listener: () => void): () => void {
  listeners.add(listener);
  if (typeof window === "undefined") {
    return () => {
      listeners.delete(listener);
    };
  }
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function addBadge(
  current: readonly BadgeId[],
  id: BadgeId,
): { readonly next: readonly BadgeId[]; readonly added: boolean } {
  if (current.includes(id)) return { next: current, added: false };
  const set = new Set<BadgeId>([...current, id]);
  const next = BADGE_IDS.filter((badgeId) => set.has(badgeId));
  return { next, added: true };
}

export function unlockStoredBadge(id: BadgeId): boolean {
  const current = getBadgesSnapshot();
  const { next, added } = addBadge(current, id);
  if (!added) return false;
  const serialized = JSON.stringify(next);
  cachedRaw = serialized;
  cachedList = next;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, serialized);
    } catch {
      // Ignore storage quota or private-mode errors.
    }
  }
  for (const listener of listeners) listener();
  return true;
}

export function resetBadgesCache(): void {
  cachedRaw = undefined;
  cachedList = EMPTY_BADGES;
}
