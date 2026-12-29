import dotenv from 'dotenv';
dotenv.config();

import { Sequelize } from 'sequelize';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ============================================
// 1. LOCAL SQLite
// ============================================
const sqlite = new Sequelize({
  dialect: 'sqlite',
  storage: path.join(__dirname, 'database.sqlite'),
  logging: false,
});

// ============================================
// 2. NEON
// ============================================
process.env.DATABASE_URL = process.env.NEON_URL || process.env.DATABASE_URL;
process.env.DB_DIALECT = 'postgres';
process.env.NODE_ENV = 'production';

const { sequelize: postgres, connectDB } = await import('./config/db.js');

// ============================================
// 3. REGISTER ALL MODELS
// ============================================
await import('./models/User.js');
await import('./models/Course.js');
await import('./models/Department.js');
await import('./models/Faculty.js');
await import('./models/Notification.js');
await import('./models/Result.js');
await import('./models/Gallery.js');
await import('./models/Message.js');
await import('./models/Committee.js');
await import('./models/CommitteeMember.js');
await import('./models/Placement.js');
await import('./models/Alumni.js');
await import('./models/HeroSlide.js');
await import('./models/AcademicResource.js');
await import('./models/Prospectus.js');
await import('./models/Activity.js');
await import('./models/Admission.js');
await import('./models/Event.js');
await import('./models/Topper.js');

// ============================================
// 4. HELPER — Convert SQLite row → Postgres types
// ============================================
function normalizeRow(model, row) {
  const out = {};

  for (const [key, value] of Object.entries(row)) {
    const attr = model.rawAttributes[key];
    if (!attr) {
      continue;
    }

    const typeName = attr.type?.key || attr.type?.constructor?.name;

    if (typeName === 'BOOLEAN' && (value === 0 || value === 1)) {
      out[key] = value === 1;
    }
    else if (typeName === 'DATE' && typeof value === 'number') {
      out[key] = new Date(value);
    }
    else {
      out[key] = value;
    }
  }

  return out;
}

// ============================================
// 5. MIGRATION
// ============================================
async function migrate() {
  try {
    console.log('🔌 Connecting to local SQLite...');
    await sqlite.authenticate();

    console.log('🔌 Connecting to Neon PostgreSQL...');
    await connectDB();

    console.log('\n📦 Force-creating all tables in Neon...');
    await postgres.sync({ force: true });
    console.log('✅ Tables created\n');

    const [tables] = await sqlite.query(
      "SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%';"
    );
    console.log(`📋 Found ${tables.length} SQLite tables\n`);

    let success = 0, skipped = 0, failed = 0;
    const failedTables = [];

    for (const { name: tableName } of tables) {
      process.stdout.write(`➡️  ${tableName}... `);
      const [rows] = await sqlite.query(`SELECT * FROM \`${tableName}\``);

      if (!rows.length) {
        console.log('⏭️  empty');
        skipped++;
        continue;
      }

      const model = Object.values(postgres.models).find(
        m => m.getTableName() === tableName
      );

      if (!model) {
        console.log(`⚠️  no matching model — skipped`);
        skipped++;
        continue;
      }

      const normalizedRows = rows.map(r => normalizeRow(model, r));

      try {
        await postgres.getQueryInterface().bulkInsert(
          tableName,
          normalizedRows,
          { ignoreDuplicates: true }
        );
        console.log(`✅ ${normalizedRows.length} rows`);
        success++;
      } catch (err) {
        console.log(`❌ ${err.message}`);
        failed++;
        failedTables.push({ table: tableName, error: err.message });
      }
    }

    console.log('\n============================================');
    console.log(`✅ Successful: ${success}`);
    console.log(`⏭️  Skipped:    ${skipped}`);
    console.log(`❌ Failed:     ${failed}`);
    if (failedTables.length) {
      console.log('\nFailed tables:');
      failedTables.forEach(f => console.log(`   • ${f.table}: ${f.error}`));
    }
    console.log('============================================\n');

    if (failed === 0) console.log('🎉 MIGRATION COMPLETE!\n');

    process.exit(0);
  } catch (err) {
    console.error('\n❌ Migration failed:', err.message);
    console.error(err);
    process.exit(1);
  }
}

migrate();