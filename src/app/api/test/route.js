export const dynamic = 'force-dynamic';
import { NextResponse } from "next/server";

export async function GET(request) {
  console.log('Test GET request received');
  return NextResponse.json({
    message: "Test endpoint working",
    method: "GET",
    timestamp: new Date().toISOString(),
    url: request.url
  });
}

export async function POST(request) {
  console.log('Test POST request received');
  try {
    const body = await request.json();
    console.log('Request body:', body);
    
    return NextResponse.json({
      message: "Test POST endpoint working",
      method: "POST",
      timestamp: new Date().toISOString(),
      receivedData: body
    });
  } catch (error) {
    return NextResponse.json({
      message: "Test POST endpoint working (no JSON body)",
      method: "POST",
      timestamp: new Date().toISOString(),
      error: error.message
    });
  }
}
