const express = require("express");
const router = express.Router();
const articleHandler = require("../router_handler/article");
//方法和路由分离
router.get("/getList", articleHandler.getList);
router.get("/getUserList", articleHandler.getUserList);
router.get("/getContent", articleHandler.getContent);
router.get("/getCSDNImg", articleHandler.getCSDNImg);
router.get("/getArticleInfo", articleHandler.getArticleInfo);
router.get("/recommendArticle", articleHandler.recommendArticle);
module.exports = router;
