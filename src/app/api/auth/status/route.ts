import { NextRequest, NextResponse } from 'next/server'
import { getServerAuthSession } from '@/server-auth'

export async function GET(req: NextRequest) {
  try {
    const session = await getServerAuthSession()

    return NextResponse.json({
      authenticated: !!session,
      user: session?.user || null
    })
  } catch (error) {
    return NextResponse.json({
      authenticated: false,
      user: null
    })
  }
}
