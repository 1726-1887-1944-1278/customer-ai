import { prisma } from '@/lib/prisma';

/**
 * Health status interface for the application
 */
export interface HealthStatus {
  status: 'healthy' | 'degraded' | 'unhealthy';
  timestamp: string; // ISO 8601 format
  uptime: number; // milliseconds since process start
  version: string; // application version
  checks: {
    database: boolean; // database connectivity
  };
}

/**
 * Get the application version from package.json
 */
function getVersion(): string {
  try {
    // In a Node.js environment, we can require package.json
    const packageJson = require('../../package.json');
    return packageJson.version || '0.0.0';
  } catch {
    return '0.0.0';
  }
}

/**
 * Check database connectivity
 */
async function checkDatabase(): Promise<boolean> {
  try {
    await prisma.$queryRaw`SELECT 1`;
    return true;
  } catch {
    return false;
  }
}

/**
 * Get application uptime in milliseconds
 */
function getUptime(): number {
  try {
    if (typeof process === 'undefined' || !process.uptime) {
      return 0;
    }
    return process.uptime() * 1000; // Convert seconds to milliseconds
  } catch {
    return 0;
  }
}

/**
 * Perform a health check on the application
 * Returns a HealthStatus object with the current health state
 */
export async function healthcheck(): Promise<HealthStatus> {
  const databaseCheck = await checkDatabase();

  const status: 'healthy' | 'degraded' | 'unhealthy' = databaseCheck
    ? 'healthy'
    : 'unhealthy';

  return {
    status,
    timestamp: new Date().toISOString(),
    uptime: getUptime(),
    version: getVersion(),
    checks: {
      database: databaseCheck,
    },
  };
}
