const mysql = require("mysql");

const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "123456",
  port: "3306",
  database: "graduate",
});
module.exports = pool;
