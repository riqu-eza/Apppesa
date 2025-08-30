import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const body = await req.json();
  console.log("M-Pesa Callback Data:", JSON.stringify(body, null, 2));

  // TODO: Save transaction details in DB
  return NextResponse.json({ message: "Callback received successfully" });
}
