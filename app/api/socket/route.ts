// Socket.io API Route Handler

import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  // Socket.io will be initialized via custom server or middleware
  // This route exists to handle socket.io path mapping
  return NextResponse.json({ message: 'Socket.io endpoint' });
}
