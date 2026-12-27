import { NextResponse, type NextRequest } from 'next/server'
import { db } from '@/lib/db'

const noStore = { headers: { 'Cache-Control': 'no-store' } }

// Render calls this every few seconds, so by default it only confirms the app is responding.
// Querying Postgres each time would stop the serverless database from ever scaling to zero.
// Use /api/health?db=1 to check the database connection too.
export async function GET(request: NextRequest) {
  if (request.nextUrl.searchParams.get('db') !== '1') {
    return NextResponse.json({ ok: true }, noStore)
  }
  try {
    await db.$queryRaw`SELECT 1`
    return NextResponse.json({ ok: true, db: 'up' }, noStore)
  } catch {
    return NextResponse.json({ ok: false, db: 'down' }, { status: 503, ...noStore })
  }
}
