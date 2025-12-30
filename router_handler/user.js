const jwt = require("jsonwebtoken");
const { debug } = require("request");
const { spawn } = require("child_process");
const secretKey = "Handsome Wu";
const db = require("../db/index");
//获取用户信息
exports.getUserInfo = (req, res) => {
  let userNames = req.query.userName;
  const sql = `SELECT * FROM userInfo WHERE userName IN (${userNames.join(
    ", "
  )})`;
  db.query(sql, function (err, result) {
    if (err) {
      res.send({
        status: 500,
        message: "查询出错",
      });
    } else {
      res.send({
        status: 200,
        message: "查询成功",
        data: result,
      });
    }
  });
};
//判断token是否失效
exports.tokenExpried = (req, res) => {
  console.log(123);
  res.send({
    status: 200,
  });
};
//判断用户名是否已经存在
exports.checkName = (req, res) => {
  let userName = req.query.userName;
  let sql = "SELECT * FROM userInfo WHERE userName = ?";
  db.query(sql, userName, function (err, result) {
    console.log(result);
    if (!result || result.length !== 0) {
      res.send({
        status: 400,
        message: "用户名已存在",
      });
    } else {
      res.send({
        status: 200,
        message: "用户名可用",
      });
    }
  });
};
//waiting for preparing
exports.userRegister = (req, res) => {
  console.log(777);
  const now = new Date(); // 创建一个 Date 对象，表示当前时间
  const year = now.getFullYear(); // 获取当前年份
  const month = now.getMonth() + 1; // 获取当前月份（注意要加 1，因为月份是从 0 开始计数的）
  const date = now.getDate(); // 获取当前日期
  const attendTime = `${year}-${month < 10 ? "0" : ""}${month}-${
    date < 10 ? "0" : ""
  }${date}`;
  let userName = req.body.userName;
  console.log(userName);
  let pwd = req.body.password;
  let arr = req.body.keywords;
  console.log(arr);
  // 将数组转换为 JSON 对象
  const keywords = {};
  arr.forEach((item) => {
    keywords[item] = 1;
  });
  console.log(999);
  // 将 JSON 对象转换为字符串
  kwds = JSON.stringify(keywords);
  console.log(keywords);
  let sql =
    "INSERT INTO userInfo (userName, nickName, pwd, keywords, attendTime,age) VALUES (?, ?, ?, ?, ?, ?);";
  db.query(
    sql,
    [userName, userName, pwd, kwds, attendTime, 21],
    function (err, result) {
      if (err) {
        res.send({
          status: 500,
          message: "注册失败",
        });
      } else {
        res.send({
          status: 200,
          message: "注册成功",
        });
      }
    }
  );
};
exports.userLogin = (req, res) => {
  let userName = req.body.userName;
  let pwd = req.body.pwd;
  let sql = "SELECT * FROM userInfo WHERE userName = ?";
  //查，性能可优化
  db.query(sql, userName, function (err, result) {
    if (result.length === 0) {
      res.send({
        status: 400,
        message: "登陆失败",
      });
    } else if (result[0].pwd === pwd) {
      res.send({
        status: 200,
        message: "登陆成功",
        token: jwt.sign({ userName: userName }, secretKey, {
          expiresIn: "10h",
        }),
      });
    } else {
      res.send({
        status: 400,
        message: "登陆失败",
      });
    }
  });
};

exports.keywordPlus = (req, res) => {
  let sql = "SELECT * FROM userInfo WHERE userName = ?";
  let updateSql = "UPDATE userInfo SET keywords = ? WHERE userName = ?";
  //查，性能可优化
  db.query(sql, req.user.userName, function (err, result) {
    console.log(result);
    if (result.length === 0) {
      let obj = {};
      obj.code = 500;
      obj.message = "修改失败";
      res.send(obj);
    }
    let userKeywords = JSON.parse(result[0].keywords);
    console.log(userKeywords);
    let arr = req.body.articleKeywords.split(" ");
    let articleObj = arr.reduce((acc, val) => ({ ...acc, [val]: 1 }), {});
    //合并两个obj，新的直接增加，有的相加系数
    Object.entries(articleObj).forEach(([key, value]) => {
      if (userKeywords.hasOwnProperty(key)) {
        userKeywords[key] += value;
      } else {
        userKeywords[key] = value;
      }
    });
    userKeywords = JSON.stringify(userKeywords);
    db.query(updateSql, [userKeywords, req.user.userName], (err, result) => {
      // console.log(result);
    });
    let obj = {};
    obj.code = 200;
    obj.userKeywords = userKeywords;
    obj.message = "修改成功";
    res.send(obj);
  });
};

exports.keywordSubtract = (req, res) => {
  let sql = "SELECT * FROM userInfo WHERE userName = ?";
  let updateSql = "UPDATE userInfo SET keywords = ? WHERE userName = ?";
  let obj = {};
  //查，性能可优化
  let isFinished = false;
  db.query(sql, req.user.userName, function (err, result) {
    console.log(result);
    if (result.length === 0) {
      obj.code = 500;
      obj.message = "修改失败";
      isFinished = true;
      return;
    }
    let userKeywords = JSON.parse(result[0].keywords);
    if (!isFinished) {
      let arr = req.body.articleKeywords.split(" ");
      let articleObj = arr.reduce((acc, val) => ({ ...acc, [val]: 1 }), {});
      //合并两个obj，新的直接增加，有的相加系数
      Object.entries(articleObj).forEach(([key, value]) => {
        if (!userKeywords.hasOwnProperty(key)) {
          obj.code = 500;
          obj.message = "并未点赞/收藏该文章";
          isFinished = true;
          return;
        }
        userKeywords[key] -= value;
        if (userKeywords[key] === 0) {
          delete userKeywords[key];
        }
      });
    }
    if (!isFinished) {
      userKeywords = JSON.stringify(userKeywords);
      db.query(updateSql, [userKeywords, req.user.userName], (err, result) => {
        // console.log(result);
      });
      obj.code = 200;
      obj.userKeywords = userKeywords;
      obj.message = "修改成功";
    }
    res.send(obj);
  });
};

exports.checkLikeAndCollection = (req, res) => {
  let sql = "SELECT * FROM collectionAndLike WHERE userName=? AND articleId=?";
  let userName = req.user.userName;
  let articleId = req.query.articleId;
  console.log(req.query);
  db.query(sql, [userName, articleId], function (err, result) {
    console.log(result);
    if (result === undefined || result.length === 0) {
      res.send({
        code: 404,
        type: [],
      });
    } else if (result.length === 2) {
      res.send({
        code: 200,
        type: ["like", "collection"],
      });
    } else if (result.length === 1) {
      res.send({
        code: 200,
        type: [result[0].type],
      });
    }
  });
};

exports.updateLikeAndCollection = (req, res) => {
  const isRemove = req.body.isRemove;
  const sql = isRemove
    ? "DELETE FROM collectionAndLike WHERE userName = ? AND articleId = ? AND type = ?;"
    : "INSERT INTO collectionAndLike (userName, articleId, type, date) VALUES (?,?,?,?)";
  const userName = req.user.userName;
  const articleId = req.body.articleId;
  const type = req.body.type;
  const date = new Date(); // 新添加的日期值为当前时间
  console.log(type);
  db.query(sql, [userName, articleId, type, date], function (err, result) {
    if (err) {
      console.log(err);
      res.send({
        code: 500,
        message: "操作失败",
      });
      return;
    }
    console.log(result);
    let sql2 = "";
    if (type === "like") {
      sql2 = isRemove
        ? "UPDATE article SET likeCount = likeCount - 1 WHERE articleId = ?;"
        : "UPDATE article SET likeCount = likeCount + 1 WHERE articleId = ?;";
    } else {
      sql2 = isRemove
        ? "UPDATE article SET collect = collect - 1 WHERE articleId = ?;"
        : "UPDATE article SET collect = collect + 1 WHERE articleId = ?;";
    }
    db.query(sql2, [articleId], function (err, result) {
      if (err) {
        console.log(err);
        res.send({
          code: 500,
          message: "操作失败",
        });
        return;
      }
      console.log(result);
      res.send({
        code: 200,
        message: "操作成功",
      });
    });
  });
};

exports.updateViewer = (req, res) => {
  let sql = "UPDATE article SET viewCount = viewCount + 1 WHERE articleId = ?;";
  let userName = req.user.userName;
  let articleId = req.query.articleId;
  console.log(articleId);
  db.query(sql, [articleId], function (err, result) {
    // console.log(result);
    if (result) {
      res.send({
        code: 200,
        message: "操作成功",
      });
    } else {
      res.send({
        code: 500,
        message: "操作失败",
      });
    }
  });
};
//获取用户的收藏列表
exports.getLikeAndCollectionList = (req, res) => {
  let sql = `SELECT collectionAndLike.*, article.*
  FROM collectionAndLike
  INNER JOIN article
  ON collectionAndLike.articleId = article.articleId
  WHERE collectionAndLike.userName = ?`;
  let userName = req.user.userName;
  db.query(sql, [userName], function (err, result) {
    // console.log(result);
    if (err) {
      res.send({
        code: 500,
        message: "fail",
      });
    } else {
      res.send({
        code: 200,
        data: result,
      });
    }
  });
};

//获取其他用户信息，进入主页
exports.getUserBlog = async (req, res) => {
  let sql = "SELECT * FROM userInfo where userName = ?";
  //查，性能可优化
  db.query(sql, req.query.userName, function (err, result) {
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
//获取相似用户
exports.getSimilarUser = async (req, res) => {
  let sql = "SELECT * FROM userInfo where userName = ?";
  //查，性能可优化
  let data = [];
  db.query(sql, req.user.userName, function (err, result) {
    if (err) {
      console.log("[SELECT ERROR] - ", err.message);
      return;
    }
    getUser(result[0], (rst) => {
      console.log(rst);
      const sql2 = `SELECT * FROM userInfo WHERE userName IN (?)`;
      db.query(sql2, [rst.recommendUsers], function (err, result) {
        if (err) {
          console.log("[SELECT ERROR] - ", err.message);
          res.send("sql error");
          return;
        } else {
          res.send({
            status: 200,
            data: result,
          });
        }
      });
    });
  });
};

const getUser = async (user, callback) => {
  const pythonProcess = spawn("python", [
    "./recommend/getSimilarUser.py",
    user.userName,
    user.nickName,
    user.Follower,
    user.Viewer,
    user.Rank,
    user.articleNum,
    user.attendTime,
    user.keywords,
    user.age,
  ]);
  let output = "";

  await pythonProcess.stdout.on("data", (data) => {
    // console.log(`stdout: ${data}`);
    output += data.toString();
    const fixedJsonString = output.replace(/'/g, '"');
    rst = JSON.parse(fixedJsonString);
    callback(rst);
    // console.log(rst);
  });

  pythonProcess.stderr.on("data", (data) => {
    console.error(`stderr: ${data}`);
  });

  pythonProcess.on("close", (code) => {
    console.log(`child process exited with code ${code}`);
  });
};
//未写好的接口
exports.bindWechat = (req, res) => {
  let code = req.body.code;
  let username = req.body.username;
  let password = req.body.pwd;
  let appid = "wx0f5fe820060cfca1";
  let secret = "ec23ec1373ab08002f32924c85da4baa";
  request.get(
    `https://api.weixin.qq.com/sns/jscode2session?appid=${appid}&secret=${secret}&js_code=${code}&grant_type=authorization_code`,
    function (error, response, body) {
      var openid = JSON.parse(body).openid;
      console.log(openid);
      // 验证原有账号的用户名和密码
      if (username === "YOUR_USERNAME" && password === "YOUR_PASSWORD") {
        // 将微信号和原有账号进行绑定
        // ...
        res.json({ success: true });
      } else {
        res.json({ success: false });
      }
    }
  );
};
