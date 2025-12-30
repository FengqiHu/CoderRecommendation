const db = require("../db/index");
const jwt = require("jsonwebtoken");
const request = require("request");
const { spawn } = require("child_process");
const { type } = require("os");
const { json } = require("express");
const { result } = require("@hapi/joi/lib/base");

exports.getList = (req, res) => {
  let sql = "SELECT * FROM article ORDER BY likeCount DESC";
  //查，性能可优化
  let data = [];
  db.query(sql, function (err, result) {
    if (err) {
      console.log("[SELECT ERROR] - ", err.message);
      return;
    }
    // let data = [];
    for (let i = 0; i < 20; i++) {
      data.push(result[i]);
    }
    res.send({
      status: 200,
      data: data,
    });
  });
};

exports.getContent = (req, res) => {
  let sql = "SELECT * FROM articleContent WHERE articleId = ?";
  //查，性能可优化
  let data = [];
  db.query(sql, req.query.articleId, function (err, result) {
    if (err) {
      console.log("[SELECT ERROR] - ", err.message);
      return;
    }
    // console.log(result);
    res.send({
      status: 200,
      data: result,
    });
  });
};

exports.getCSDNImg = (req, res) => {
  const url = req.query.url; // 获取请求的URL
  const options = {
    url: url,
    headers: {
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/58.0.3029.110 Safari/537.36",
    },
  };
  request(options).pipe(res); // 将请求转发到目标网站，并返回请求结果
};

exports.getArticleInfo = (req, res) => {
  console.log(req.query.articleId);
  let sql = "SELECT * FROM article WHERE articleId = ?";
  db.query(sql, req.query.articleId, function (err, result) {
    if (err) {
      console.log("[SELECT ERROR] - ", err.message);
      res.send("sql error");
      return;
    }
    res.send(result);
  });
};
//获取其他用户的文章列表
exports.getUserList = (req, res) => {
  console.log(req.query.userName);
  let sql = "SELECT * FROM article WHERE userName = ?";
  db.query(sql, req.query.userName, function (err, result) {
    if (err) {
      console.log("[SELECT ERROR] - ", err.message);
      res.send("sql error");
      return;
    }
    res.send({
      code: 200,
      data: result,
    });
  });
};
exports.recommendArticle = async (req, res) => {
  let sql = "SELECT * FROM userInfo where userName = ?";
  //查，性能可优化
  let data = [];
  db.query(sql, req.user.userName, function (err, result) {
    if (err) {
      console.log("[SELECT ERROR] - ", err.message);
      return;
    }
    getrecommendArticle(result[0], (rst) => {
      console.log(rst.recommendArticles);
      const sql2 = `SELECT * FROM article WHERE articleId IN (${rst.recommendArticles.join(
        ", "
      )})`;
      db.query(sql2, function (err, result) {
        if (err) {
          console.log("[SELECT ERROR] - ", err.message);
          res.send("sql error");
          return;
        } else {
          res.send({
            status: 200,
            data: result,
            recommendUsers: rst.recommendUsers,
          });
        }
      });
    });
  });
};

const getrecommendArticle = async (user, callback) => {
  const pythonProcess = spawn("python", [
    "./recommend/getArticle.py",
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
