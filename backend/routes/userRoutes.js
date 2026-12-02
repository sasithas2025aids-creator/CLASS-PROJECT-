const express = require("express");
const router = express.Router();

const {
    registerUser,
    loginUser,
    getusers
} = require("../controller/userController");

const authmiddleware = require("../middleware/authmiddleware");
const authorizerole = require("../middleware/rolemiddleware");


router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/getusers",
     authmiddleware,
     authorizerole("admin"),
     getusers
    )

module.exports = router;