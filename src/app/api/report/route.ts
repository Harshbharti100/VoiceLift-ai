import { NextResponse } from "next/server";
import { generateBusinessReport } from "@/services/sentiment";

export async function POST(
  req: Request
) {
  const body =
    await req.json();

  const report =
    await generateBusinessReport(
      body.feedback
    );

  return NextResponse.json({
    report,
  });
}