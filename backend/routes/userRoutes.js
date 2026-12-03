

const express = require("express");
const router = express.Router();

const {
    getusers,
    getMyDetails
} = require("../controller/userController");

const authmiddleware = require("../middleware/authmiddleware");
const authorizerole = require("../middleware/rolemiddleware");

// GET ALL USERS (ADMIN ONLY)
router.get(
    "/getusers",
    authmiddleware,
    authorizerole("admin"),
    getusers
);

// GET LOGGED-IN USER PROFILE
router.get(
    "/mydetails",
    authmiddleware,
    getMyDetails
);

module.exports = router;
