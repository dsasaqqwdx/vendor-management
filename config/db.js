const mysql = require("mysql2");

const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "Tejasri235",
  database: "inventory_db",
});

module.exports = pool.promise();