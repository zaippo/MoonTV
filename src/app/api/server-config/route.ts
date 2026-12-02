export const runtime = 'edge';

export async function GET() {
  return Response.json({
    SiteName: process.env.SITE_NAME || 'MoonTV',
    StorageType: 'localstorage',
  });
}
