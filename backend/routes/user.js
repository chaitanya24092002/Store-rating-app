const router = require("express").Router();
const auth = require("../middleware/auth");
const user = require("../controllers/userController");

router.get("/stores", auth, user.stores);
router.post("/rate", auth, user.rate);

module.exports = router;
