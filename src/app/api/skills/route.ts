import { NextResponse } from "next/server";
import { SKILLS_DATA } from "@/lib/portfolio-data";

export async function GET() {
  try {
    return NextResponse.json(SKILLS_DATA, { status: 200 });
  } catch (error) {
    console.error("[GET /api/skills] Failed to load skills data:", error);
    return NextResponse.json(
      { error: "Unable to load skills analytics data." },
      { status: 500 }
    );
  }
}
