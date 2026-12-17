import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const { getPayload } = await import('payload');
    const { default: configPromise } = await import('@payload-config');
    const config = await configPromise;
    const payload = await getPayload({ config });

    const result: Record<string, unknown> = {};
    try {
      result.homepage = await payload.findGlobal({ slug: 'homepage' });
    } catch (e: unknown) {
      result.homepageError = String(e);
    }

    try {
      result.about = await payload.findGlobal({ slug: 'about' });
    } catch (e: unknown) {
      result.aboutError = String(e);
    }

    return NextResponse.json(result);
  } catch (error: unknown) {
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}
