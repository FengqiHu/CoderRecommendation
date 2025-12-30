const express = require("express");
const expressJoi = require("@escook/express-joi");
const userinfoHandler = require("../router_handler/userInfo");
const router = express.Router();
//方法和路由分离
router.get("/getInfo", userinfoHandler.getInfo);
module.exports = router;
