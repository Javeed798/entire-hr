import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';

export async function GET() {
  try {
    // Test if Better Auth is configured
    const authConfig = {
      hasDatabase: !!process.env.DATABASE_URL,
      hasSecret: !!process.env.BETTER_AUTH_SECRET,
      hasGoogle: !!process.env.GOOGLE_CLIENT_ID,
      hasGithub: !!process.env.GITHUB_CLIENT_ID,
    };

    return NextResponse.json({
      status: 'ok',
      auth: authConfig,
      message: 'Debug endpoint working',
    });
  } catch (error) {
    return NextResponse.json({
      status: 'error',
      error: error instanceof Error ? error.message : 'Unknown error',
    }, { status: 500 });
  }
}
