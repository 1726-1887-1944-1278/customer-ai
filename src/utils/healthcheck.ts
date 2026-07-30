/**
 * Health status interface for the application
 */
export interface HealthStatus {
  status: 'healthy' | 'degraded' | 'unhealthy';
  timestamp: string; // ISO 8601 format
  uptime: number; // milliseconds since page load
  version: string; // application version
  checks: {
    dom: boolean; // DOM availability
    memory: boolean; // memory usage < 90%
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
 * Check if DOM is available
 */
function checkDom(): boolean {
  try {
    // In a server environment, document won't exist
    // In a browser environment, we check if document.documentElement exists
    if (typeof document === 'undefined') {
      return false;
    }
    return document.documentElement !== null;
  } catch {
    return false;
  }
}

/**
 * Check memory usage
 * Returns true if memory usage is below 90%
 */
function checkMemory(): boolean {
  try {
    // In a browser environment, performance.memory might not be available
    if (typeof performance === 'undefined' || !performance.memory) {
      return true; // Assume healthy if we can't check
    }
    const usagePercent = (performance.memory.usedJSHeapSize / performance.memory.jsHeapSizeLimit) * 100;
    return usagePercent < 90;
  } catch {
    return true; // Assume healthy if we can't check
  }
}

/**
 * Get application uptime in milliseconds
 */
function getUptime(): number {
  try {
    if (typeof performance === 'undefined' || !performance.now) {
      return 0;
    }
    return performance.now();
  } catch {
    return 0;
  }
}

/**
 * Perform a health check on the application
 * Returns a HealthStatus object with the current health state
 */
export function healthcheck(): HealthStatus {
  const domCheck = checkDom();
  const memoryCheck = checkMemory();

  let status: 'healthy' | 'degraded' | 'unhealthy';
  if (!domCheck) {
    status = 'unhealthy';
  } else if (!memoryCheck) {
    status = 'degraded';
  } else {
    status = 'healthy';
  }

  return {
    status,
    timestamp: new Date().toISOString(),
    uptime: getUptime(),
    version: getVersion(),
    checks: {
      dom: domCheck,
      memory: memoryCheck,
    },
  };
}
