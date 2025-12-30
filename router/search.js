const express = require("express");
const router = express.Router();
const searchHandler = require("../router_handler/search");
//方法和路由分离
router.get("/search", searchHandler.search);
module.exports = router;
