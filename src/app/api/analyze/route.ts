import { NextResponse } from "next/server";
import { analyzeSentiment } from "@/services/sentiment";

export async function POST(
  req: Request
) {
  const body =
    await req.json();

  const sentiment =
    await analyzeSentiment(
      body.text
    );

  return NextResponse.json({
    sentiment,
  });
}