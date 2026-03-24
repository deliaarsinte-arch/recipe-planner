const db = require('./config/database');

async function testConnection() {
  try {
    console.log('🔍 Testing database connection...');
    const result = await db.query('SELECT NOW() as current_time');
    console.log('✅ Database connected successfully!');
    console.log(`📅 Server time: ${result.rows[0].current_time}`);
    process.exit(0);
  } catch (error) {
    console.error('❌ Database connection failed:', error.message);
    console.log('\n📝 Make sure PostgreSQL is running and credentials in .env are correct');
    process.exit(1);
  }
}

testConnection();
