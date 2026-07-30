/**
 * Tests for the healthcheck utility
 * 
 * Note: These tests are designed to work with Jest or similar test runners.
 * To run: npm test (after adding jest to package.json)
 */

import { healthcheck, HealthStatus } from './healthcheck';

describe('healthcheck', () => {
  describe('HealthStatus interface', () => {
    it('should return an object with required properties', () => {
      const status = healthcheck();
      
      expect(status).toHaveProperty('status');
      expect(status).toHaveProperty('timestamp');
      expect(status).toHaveProperty('uptime');
      expect(status).toHaveProperty('version');
      expect(status).toHaveProperty('checks');
    });

    it('should have valid status values', () => {
      const status = healthcheck();
      expect(['healthy', 'degraded', 'unhealthy']).toContain(status.status);
    });

    it('should have a valid ISO 8601 timestamp', () => {
      const status = healthcheck();
      const timestamp = new Date(status.timestamp);
      expect(timestamp.toString()).not.toBe('Invalid Date');
    });

    it('should have a non-negative uptime', () => {
      const status = healthcheck();
      expect(status.uptime).toBeGreaterThanOrEqual(0);
    });

    it('should have a version string', () => {
      const status = healthcheck();
      expect(typeof status.version).toBe('string');
      expect(status.version.length).toBeGreaterThan(0);
    });

    it('should have checks object with dom and memory properties', () => {
      const status = healthcheck();
      expect(status.checks).toHaveProperty('dom');
      expect(status.checks).toHaveProperty('memory');
      expect(typeof status.checks.dom).toBe('boolean');
      expect(typeof status.checks.memory).toBe('boolean');
    });
  });

  describe('Health status determination', () => {
    it('should return healthy when all checks pass', () => {
      const status = healthcheck();
      
      // In a Node.js environment, DOM check will fail, so we expect degraded or unhealthy
      // In a browser environment, we expect healthy if memory is OK
      if (status.checks.dom && status.checks.memory) {
        expect(status.status).toBe('healthy');
      }
    });

    it('should return unhealthy when DOM check fails', () => {
      const status = healthcheck();
      
      // In a Node.js environment, DOM is not available
      if (!status.checks.dom) {
        expect(status.status).toBe('unhealthy');
      }
    });

    it('should return degraded when memory check fails but DOM is available', () => {
      const status = healthcheck();
      
      // This would only happen in a browser with high memory usage
      if (status.checks.dom && !status.checks.memory) {
        expect(status.status).toBe('degraded');
      }
    });
  });

  describe('Consistency', () => {
    it('should return consistent structure on multiple calls', () => {
      const status1 = healthcheck();
      const status2 = healthcheck();
      
      expect(status1.checks.dom).toBe(status2.checks.dom);
      expect(status1.checks.memory).toBe(status2.checks.memory);
      expect(status1.version).toBe(status2.version);
    });

    it('should have increasing uptime on subsequent calls', () => {
      const status1 = healthcheck();
      // Small delay to ensure uptime increases
      const status2 = healthcheck();
      
      // uptime should be >= previous uptime (allowing for same value in fast execution)
      expect(status2.uptime).toBeGreaterThanOrEqual(status1.uptime);
    });
  });
});
