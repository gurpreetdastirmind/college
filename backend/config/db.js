import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, '../.env') });

// ✅ DATABASE_URL takes priority over DB_DIALECT
const dialect = process.env.DATABASE_URL
  ? 'postgres'
  : (process.env.DB_DIALECT || 'sqlite');

let sequelize;

if (process.env.DATABASE_URL) {
  // Neon / Render / Railway style connection string
  console.log('🌐 Connecting via DATABASE_URL (Postgres)');

  sequelize = new Sequelize(process.env.DATABASE_URL, {
    dialect: 'postgres',
    logging: false,
    dialectOptions: {
      ssl: {
        require: true,
        rejectUnauthorized: false,
      },
    },
    pool: { max: 5, min: 0, acquire: 30000, idle: 10000 },
    define: { timestamps: true, underscored: false },
  });
} else if (dialect === 'sqlite') {
  const backendRoot = path.resolve(__dirname, '..');
  const dbStorage = process.env.DB_STORAGE
    ? path.resolve(backendRoot, process.env.DB_STORAGE)
    : path.join(backendRoot, 'database.sqlite');

  console.log(`📁 SQLite file: ${dbStorage}`);

  sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: dbStorage,
    logging: false,
    define: { timestamps: true, underscored: false },
    pool: {
      max: 5,
      min: 0,
      acquire: 60000,
      idle: 10000,
    },
    retry: {
      match: [/SQLITE_BUSY/, /Database is locked/],
      max: 10,
    },
    dialectOptions: {
      busyTimeout: 15000,
    },
  });

  sequelize.afterConnect(async (connection) => {
    await connection.query('PRAGMA busy_timeout = 15000;');
    await connection.query('PRAGMA foreign_keys = ON;');
  });
} else {
  sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
      host: process.env.DB_HOST,
      port: process.env.DB_PORT,
      dialect,
      logging: false,
      pool: { max: 5, min: 0, acquire: 30000, idle: 10000 },
      define: { timestamps: true, underscored: false },
    }
  );
}

export const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log(`✅ Database connected (${dialect})`);

    if (dialect === 'sqlite') {
      await sequelize.query('PRAGMA busy_timeout = 15000;');

      try {
        const [rows] = await sequelize.query('PRAGMA journal_mode = WAL;');
        const mode = rows?.[0]?.journal_mode ?? 'unknown';
        console.log(`✅ SQLite journal_mode = ${mode}`);
      } catch (e) {
        console.warn('⚠️  Could not switch to WAL (file locked?). Continuing with current journal mode.');
        console.warn('   →', e.parent?.code || e.message);
      }

      await sequelize.query('PRAGMA synchronous = NORMAL;');
      await sequelize.query('PRAGMA foreign_keys = ON;');
      console.log('✅ SQLite PRAGMAs set');
    }

    // Never use alter:true on Neon — it breaks on Postgres
    const syncOptions = {};

    await sequelize.sync(syncOptions);
    console.log('✅ Models synced');
  } catch (err) {
    console.error('❌ DB connection failed:');
    console.error(err);
    if (err.errors) {
      err.errors.forEach((e) =>
        console.error(`   → [${e.type}] ${e.path}: ${e.message}`)
      );
    }
    process.exit(1);
  }
};

export { sequelize };
export default sequelize;