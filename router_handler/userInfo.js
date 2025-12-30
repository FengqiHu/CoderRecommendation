const db = require("../db/index");
// db.connect();
exports.getInfo = (req, res) => {
  console.log(req.user);
  let sql = "SELECT * FROM userInfo WHERE userName = ?";
  //查，性能可优化
  db.query(sql, req.user.userName, function (err, result) {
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
