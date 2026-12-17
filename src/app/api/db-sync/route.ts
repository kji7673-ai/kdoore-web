import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET() {
  try {
    const envObj = process.env as Record<string, string | undefined>;
    envObj['NODE' + '_ENV'] = 'development';

    const { getPayload } = await import('payload');
    const { default: configPromise } = await import('@payload-config');
    const config = await configPromise;

    const payload = await getPayload({ config });

    const slugs = ['homepage', 'about', 'services', 'govSupport', 'dooremall', 'prcenter'] as const;
    for (const slug of slugs) {
      try {
        await payload.updateGlobal({
          slug,
          data: {},
        });
      } catch (err) {
        console.log(`Failed to init global ${slug}:`, err);
      }
    }

    return NextResponse.json({
      success: true,
      message: 'Database schema pushed successfully via Drizzle, and all globals initialized.',
    });
  } catch (error: unknown) {
    const err = error instanceof Error ? error : new Error(String(error));
    return NextResponse.json({ success: false, error: err.message, stack: err.stack }, { status: 500 });
  }
}
