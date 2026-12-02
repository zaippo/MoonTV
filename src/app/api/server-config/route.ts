export const runtime = 'edge';

export async function GET() {
  return new Response(
    JSON.stringify({
      SiteName: process.env.SITE_NAME || 'MoonTV',
      StorageType: 'localstorage',
    }),
    { headers: { 'Content-Type': 'application/json' } }
  );
}
