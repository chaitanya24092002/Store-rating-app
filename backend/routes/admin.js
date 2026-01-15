const router = require("express").Router();
const auth = require("../middleware/auth");
const role = require("../middleware/role");
const admin = require("../controllers/adminController");

router.get("/dashboard", auth, role("admin"), admin.dashboard);
router.post("/add-user", auth, role("admin"), admin.addUser);
router.post("/add-store", auth, role("admin"), admin.addStore);

module.exports = router;
