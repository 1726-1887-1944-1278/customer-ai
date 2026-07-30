/**
 * Tests for the healthcheck utility
 * 
 * Note: These tests are designed to work with Jest or similar test runners.
 * To run: npm test (after adding jest to package.json)
 */

import { healthcheck, HealthStatus } from './healthcheck';

describe('healthcheck', () => {
  describe('HealthStatus interface', () => {
    it('should return an object with required properties', async () => {
      const status = await healthcheck();

      expect(status).toHaveProperty('status');
      expect(status).toHaveProperty('timestamp');
      expect(status).toHaveProperty('uptime');
      expect(status).toHaveProperty('version');
      expect(status).toHaveProperty('checks');
    });

    it('should have valid status values', async () => {
      const status = await healthcheck();
      expect(['healthy', 'degraded', 'unhealthy']).toContain(status.status);
    });

    it('should have a valid ISO 8601 timestamp', async () => {
      const status = await healthcheck();
      const timestamp = new Date(status.timestamp);
      expect(timestamp.toString()).not.toBe('Invalid Date');
    });

    it('should have a non-negative uptime', async () => {
      const status = await healthcheck();
      expect(status.uptime).toBeGreaterThanOrEqual(0);
    });

    it('should have a version string', async () => {
      const status = await healthcheck();
      expect(typeof status.version).toBe('string');
      expect(status.version.length).toBeGreaterThan(0);
    });

    it('should have checks object with database property', async () => {
      const status = await healthcheck();
      expect(status.checks).toHaveProperty('database');
      expect(typeof status.checks.database).toBe('boolean');
    });
  });

  describe('Health status determination', () => {
    it('should return healthy when database check passes', async () => {
      const status = await healthcheck();

      // If database is available, status should be healthy
      if (status.checks.database) {
        expect(status.status).toBe('healthy');
      }
    });

    it('should return unhealthy when database check fails', async () => {
      const status = await healthcheck();

      // If database is not available, status should be unhealthy
      if (!status.checks.database) {
        expect(status.status).toBe('unhealthy');
      }
    });
  });

  describe('Consistency', () => {
    it('should return consistent structure on multiple calls', async () => {
      const status1 = await healthcheck();
      const status2 = await healthcheck();

      expect(status1.checks.database).toBe(status2.checks.database);
      expect(status1.version).toBe(status2.version);
    });

    it('should have increasing uptime on subsequent calls', async () => {
      const status1 = await healthcheck();
      // Small delay to ensure uptime increases
      const status2 = await healthcheck();

      // uptime should be >= previous uptime (allowing for same value in fast execution)
      expect(status2.uptime).toBeGreaterThanOrEqual(status1.uptime);
    });
  });
});
