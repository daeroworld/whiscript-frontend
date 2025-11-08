import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const formData = await req.formData();
  
  // Convert file for backend request
  const backendReq = await fetch("http://localhost:25002/api/v1/voice", {
    method: "POST",
    body: formData, // ✅ backend receives file correctly
  });
  if (!backendReq.ok) {
    const errorText = await backendReq.text().catch(() => "No error body");
    console.error("Backend Error:", backendReq.status, errorText);
    return NextResponse.json(
      { error: "Backend request failed", status: backendReq.status, message: errorText },
      { status: 500 }
    );
  }
  const jobId = backendReq.headers.get("Location");

  // Optional: log it for debugging
  console.log("Received jobId from backend:", jobId);

  // ✅ Return jobId to frontend
  return NextResponse.json({ ok: true, jobId });
}