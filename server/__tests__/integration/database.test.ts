import { Pool } from 'pg';

describe('Database Integration', () => {
  let pool: Pool;

  beforeAll(async () => {
    pool = new Pool({
      connectionString: process.env.DATABASE_URL
    });
  });

  afterAll(async () => {
    await pool.end();
  });

  describe('Connection', () => {
    it('should connect to database', async () => {
      const result = await pool.query('SELECT NOW()');
      expect(result.rows).toHaveLength(1);
    });

    it('should handle connection errors gracefully', async () => {
      const badPool = new Pool({
        connectionString: 'postgresql://invalid:invalid@localhost:5432/invalid'
      });

      await expect(badPool.query('SELECT 1')).rejects.toThrow();
      await badPool.end();
    });
  });

  describe('Transactions', () => {
    it('should rollback on error', async () => {
      const client = await pool.connect();
      
      try {
        await client.query('BEGIN');
        await client.query('INSERT INTO recipes (id, name) VALUES ($1, $2)', ['test-id', 'Test Recipe']);
        await client.query('INVALID SQL'); // This should fail
        await client.query('COMMIT');
      } catch (error) {
        await client.query('ROLLBACK');
      } finally {
        client.release();
      }

      // Verify rollback worked
      const result = await pool.query('SELECT * FROM recipes WHERE id = $1', ['test-id']);
      expect(result.rows).toHaveLength(0);
    });
  });

  describe('Query Parameterization', () => {
    it('should use parameterized queries', async () => {
      // This test ensures we're using parameterized queries
      // to prevent SQL injection
      const maliciousInput = "'; DROP TABLE recipes; --";
      
      const result = await pool.query(
        'SELECT * FROM recipes WHERE name = $1',
        [maliciousInput]
      );

      expect(result.rows).toHaveLength(0);
      
      // Verify table still exists
      const tableCheck = await pool.query(
        "SELECT EXISTS (SELECT FROM information_schema.tables WHERE table_name = 'recipes')"
      );
      expect(tableCheck.rows[0].exists).toBe(true);
    });
  });

  describe('Performance', () => {
    it('should handle concurrent queries', async () => {
      const promises = Array.from({ length: 10 }, (_, i) =>
        pool.query('SELECT $1 as number', [i])
      );

      const results = await Promise.all(promises);
      
      expect(results).toHaveLength(10);
      results.forEach((result, i) => {
        expect(result.rows[0].number).toBe(i);
      });
    });
  });
});
