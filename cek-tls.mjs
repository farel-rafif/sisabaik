const { pool } = await import("./src/db/pool.js");

console.log("Konfigurasi SSL:", pool.options.ssl);

try {
  const c = await pool.connect();
  try {
    const result = await c.query(`
      SELECT ssl, version, cipher
      FROM pg_stat_ssl
      WHERE pid = pg_backend_pid()
    `);
    console.log("Status TLS:", result.rows[0]);
  } finally {
    c.release();
  }
} catch (error) {
  console.log("Kode:", error.code ?? "UNKNOWN");
  console.log("Pesan:", error.message);
} finally {
  await pool.end();
}
