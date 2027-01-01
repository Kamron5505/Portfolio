import { revalidatePath, revalidateTag } from 'next/cache';
import { NextResponse, type NextRequest } from 'next/server';
import { isSigned, parseReelLink, REELS_TAG, saveReelLink } from '@/lib/reels';

export const dynamic = 'force-dynamic';

const fail = (error: string, status: number) => NextResponse.json({ ok: false, error }, { status });

// Сервер автопостинга присылает адрес вышедшего ролика. Тело подписано ed25519.
export async function POST(req: NextRequest) {
  const body = await req.text();
  if (body.length > 500) return fail('bad_request', 400);
  if (!isSigned(body, req.headers.get('x-signature') ?? '')) return fail('unauthorized', 401);
  const link = parseReelLink(body);
  if (!link) return fail('bad_request', 400);
  try {
    if (!(await saveReelLink(link.id, link.url))) return fail('not_configured', 503);
  } catch (error) {
    console.error('[reels] не удалось сохранить ссылку:', error);
    return fail('failed', 500);
  }
  revalidateTag(REELS_TAG);
  for (const path of ['/', '/ru', '/uz']) revalidatePath(path);
  return NextResponse.json({ ok: true });
}
