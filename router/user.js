const express = require("express");
const expressJoi = require("@escook/express-joi");
const { register_login_schema } = require("../schema/user");
const userHandler = require("../router_handler/user");
const router = express.Router();
//方法和路由分离
router.get("/checkName", userHandler.checkName);
router.get("/updateViewer", userHandler.updateViewer);
router.get("/checkLikeAndCollection", userHandler.checkLikeAndCollection);
router.get("/getLikeAndCollectionList", userHandler.getLikeAndCollectionList);
router.get("/getSimilarUser", userHandler.getSimilarUser);
router.get("/getUserBlog", userHandler.getUserBlog);
router.post("/register", userHandler.userRegister);
router.post("/bindWechat", userHandler.bindWechat);
router.post("/login", userHandler.userLogin);
router.post("/keywordPlus", userHandler.keywordPlus);
router.post("/keywordSubtract", userHandler.keywordSubtract);
router.post("/updateLikeAndCollection", userHandler.updateLikeAndCollection);
router.post("/tokenExpried", userHandler.tokenExpried);

module.exports = router;
