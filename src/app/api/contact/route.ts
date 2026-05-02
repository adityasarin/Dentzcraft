import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, phone, service, preferredTime, message } = body;

    if (!name || !phone || !service || !preferredTime) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Log to console (replace with email/CRM integration in production)
    console.log("New appointment request:", {
      name, phone, service, preferredTime, message,
      timestamp: new Date().toISOString(),
    });

    // TODO: Send email via Resend/Nodemailer, or push to Google Sheets / CRM

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
