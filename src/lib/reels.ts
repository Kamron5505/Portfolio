import { createPublicKey, verify } from 'node:crypto';
import { unstable_cache } from 'next/cache';
import { getRedis } from './analytics-store';
import { REELS, type Reel } from './story';

// Адреса вышедших роликов. Сервер автопостинга после публикации присылает
// прямую ссылку, подписанную своим ключом; здесь лежит только открытая часть,
// поэтому секретов на сайте нет.

const KEY = 'site:reels';
export const REELS_TAG = 'reels';

const PUBLIC_KEY = createPublicKey({
  key: Buffer.from('MCowBQYDK2VwAyEAd2epA65Hx9QBRZNv3ZTCsHcRpBLg/OJ33e89AiRY+58=', 'base64'),
  format: 'der',
  type: 'spki',
});

export function isSigned(body: string, signature: string): boolean {
  try {
    return verify(null, Buffer.from(body), PUBLIC_KEY, Buffer.from(signature, 'base64'));
  } catch {
    return false;
  }
}

export function parseReelLink(body: string): { id: string; url: string } | null {
  try {
    const { id, url } = JSON.parse(body) as Record<string, unknown>;
    if (typeof id !== 'string' || typeof url !== 'string') return null;
    if (!REELS.some((r) => r.id === id)) return null;
    return /^https:\/\/www\.instagram\.com\/reel\/[\w-]{5,30}\/$/.test(url) ? { id, url } : null;
  } catch {
    return null;
  }
}

/** false — хранилище не настроено. */
export async function saveReelLink(id: string, url: string): Promise<boolean> {
  const redis = getRedis();
  if (!redis) return false;
  await redis.hset(KEY, { [id]: url });
  return true;
}

const loadLinks = unstable_cache(async () => (await getRedis()?.hgetall<Record<string, string>>(KEY)) ?? {}, [KEY], {
  revalidate: 3600,
  tags: [REELS_TAG],
});

/** Вышедшие ролики: у каждого прямая ссылка. Сбой хранилища не роняет страницу. */
export async function getReels(): Promise<(Reel & { href: string })[]> {
  const links: Record<string, string> = await loadLinks().catch(() => ({}));
  return REELS.flatMap((r) => {
    const href = r.href ?? links[r.id];
    return href ? [{ ...r, href }] : [];
  });
}
