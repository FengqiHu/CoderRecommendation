var mysql = require("mysql");

var connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "HandsomeWu",
  port: "3306",
  database: "graduate",
});

connection.connect();

var sql = "SELECT * FROM userInfo";
//查
connection.query(sql, function (err, result) {
  if (err) {
    console.log("[SELECT ERROR] - ", err.message);
    return;
  }

  console.log("--------------------------SELECT----------------------------");
  console.log(result.length);
  console.log(
    "------------------------------------------------------------\n\n"
  );
});

connection.end();
