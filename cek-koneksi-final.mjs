const { pool } = await import("./src/db/pool.js");

try {
  const c = await pool.connect();

  try {
    const db = await c.query("SELECT current_database() AS nama");

    console.log("Database:", db.rows[0].nama);
    console.log("TLS:", c.connection.stream.encrypted);
  } finally {
    c.release();
  }
} finally {
  await pool.end();
}
