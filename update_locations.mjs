import pg from 'pg';
const pool = new pg.Pool({
  host: process.env.SQL_HOST,
  user: process.env.SQL_USER,
  password: process.env.SQL_PASSWORD,
  database: process.env.SQL_DB_NAME,
});
async function update() {
  await pool.query('DELETE FROM locations');
  await pool.query(`INSERT INTO locations (lat, lng, "desc", risk, time_offset) VALUES
('18.5204', '73.8567', 'Pune Downtown Activity', 'high', 10),
('18.5562', '73.8939', 'Koregaon Park Incident', 'medium', 40),
('18.5679', '73.9143', 'Viman Nagar Cluster', 'low', 80),
('18.5913', '73.7389', 'Hinjewadi Sector', 'high', 90)`);
  console.log("Locations updated to Pune");
  process.exit(0);
}
update();
