import { Express } from 'express';
import { vi } from 'vitest';

export async function createTestApp(): Promise<Express> {
  // This will be implemented by Fenster (Backend)
  // Returns an Express app configured for testing
  throw new Error('Not implemented - waiting for Fenster to create Express app');
}

export async function getTestAuthToken(): Promise<string> {
  // This will be implemented by Fenster (Backend)
  // Returns a valid JWT token for testing
  return 'test-token';
}

export async function closeTestApp(app: Express): Promise<void> {
  // Clean up test app resources
}

export function createMockPool() {
  return {
    query: vi.fn(),
    connect: vi.fn(),
    end: vi.fn(),
  };
}

export function createMockClient() {
  return {
    query: vi.fn(),
    release: vi.fn(),
  };
}
