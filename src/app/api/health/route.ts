import { NextResponse } from 'next/server';
import { healthcheck } from '@/utils/healthcheck';

/**
 * GET /api/health — health check endpoint
 * Returns the current health status of the application
 */
export async function GET() {
  const status = await healthcheck();

  // Return appropriate HTTP status code based on health status
  const httpStatus = status.status === 'unhealthy' ? 503 : 200;

  return NextResponse.json(status, { status: httpStatus });
}
