const express = require("express");
const cors = require("cors");
const app = express();
var bodyParser = require("body-parser");
const expressJWT = require("express-jwt");
app.use(express.static("public"));
app.use(cors());
app.use(
  expressJWT({
    secret: "Handsome Wu",
    algorithms: ["HS256"],
    credentialsRequired: false, //允许无token请求
  }).unless({
    path: [
      "/api/login",
      "/article/getCSDNImg/",
      "/api/checkName",
      "/api/register",
      "/api/bindWechat",
    ],
  })
);

const userRouter = require("./router/user");
const articleRouter = require("./router/article");
const userInfoRouter = require("./router/userInfo");
const searchRouter = require("./router/search");
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));

app.use("/api", userRouter);
app.use("/article", articleRouter);
app.use("/my", userInfoRouter);
app.use("/search", searchRouter);
// 失败处理--放到最后一个app.use()
const errorToken = (err, req, res, next) => {
  if (err.name === "UnauthorizedError") {
    //  这个需要根据自己的业务逻辑来处理（ 具体的err值 请看下面）
    let obj = {};
    obj.message = "token验证失败";
    obj.code = "606";
    obj.error = err;
    res.location("/login");
    res.send(obj); //返回失败信息
  }
};
app.use(errorToken);
app.listen(3333, () => {
  console.log("running at localhost:3333");
});
