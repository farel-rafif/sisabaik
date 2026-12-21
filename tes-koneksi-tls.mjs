import pg from "pg";

const client = new pg.Client({
  host: process.env.PGHOST,
  port: Number(process.env.PGPORT),
  database: process.env.PGDATABASE,
  user: process.env.PGUSER,
  password: process.env.PGPASSWORD,
  ssl: { rejectUnauthorized: true },
});

try {
  await client.connect();

  const stream = client.connection.stream;

  console.log("TLS aktif:", stream.encrypted);
  console.log("Protokol:", stream.getProtocol?.() ?? null);
  console.log("Cipher:", stream.getCipher?.()?.name ?? null);
} catch (error) {
  console.log("Kode:", error.code ?? "UNKNOWN");
  console.log("Pesan:", error.message);
} finally {
  await client.end().catch(() => {});
}
