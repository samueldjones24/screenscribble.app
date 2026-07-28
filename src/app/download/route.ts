import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.redirect(
    "https://downloads.screenscribble.app/ScreenScribble-Setup.exe",
    302,
  );
}