const router = require("express").Router();
const auth = require("../middleware/auth");
const role = require("../middleware/role");
const owner = require("../controllers/storeOwnerController");

router.get("/dashboard", auth, role("owner"), owner.dashboard);

module.exports = router;
