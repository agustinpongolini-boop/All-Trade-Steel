import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({
    ANTHROPIC_API_KEY_SET: !!process.env.ANTHROPIC_API_KEY,
  });
}
