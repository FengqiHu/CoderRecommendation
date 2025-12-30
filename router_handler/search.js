const db = require("../db/index");
// db.connect();
exports.search = (req, res) => {
  const search = req.query.search;
  let sql =
    "SELECT * FROM article WHERE articleTitle LIKE ? OR keywords LIKE ? ORDER BY RAND() LIMIT 100;";
  let params = [`%${search}%`, `%${search}%`];
  //查，性能可优化

  db.query(sql, params, function (err, result) {
    if (err) {
      console.log("[SELECT ERROR] - ", err.message);
      return;
    }
    res.send({
      code: 200,
      data: result,
    });
  });
};
