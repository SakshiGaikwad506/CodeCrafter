import { drizzle } from 'drizzle-orm/node-postgres';
import pg from 'pg';
import * as fs from 'fs';
const pool = new pg.Pool({
  host: process.env.SQL_HOST,
  user: process.env.SQL_ADMIN_USER,
  password: process.env.SQL_ADMIN_PASSWORD,
  database: process.env.SQL_DB_NAME,
});
const db = drizzle(pool);
async function run() {
  const sql = fs.readFileSync('drizzle/0001_first_kate_bishop.sql', 'utf8');
  const statements = sql.split('--> statement-breakpoint');
  for (const statement of statements) {
    await pool.query(statement);
  }
  console.log("done");
  process.exit(0);
}
run();
