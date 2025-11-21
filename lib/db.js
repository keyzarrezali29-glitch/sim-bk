import mysql from "mysql2/promise";

export async function connectDB() {
  const db = await mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "db_simbk"
  });

  return db;
}
