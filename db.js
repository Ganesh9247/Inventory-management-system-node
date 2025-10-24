import mysql from "mysql2";

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "root",
  database: "inventory_db"
});

db.connect((err) => {
  if (err) throw err;
  console.log("MySQL Database connected successfully.");
});

export default db;
