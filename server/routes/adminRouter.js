const router = require("express").Router();
const AdminController = require("../controller/admin-controller");
const isAuthMiddleware = require("../middlewares/isAuth-middleware");

router.get("/", isAuthMiddleware, AdminController.getAllUsers); // GET /admin/users
router.put("/:id/role", isAuthMiddleware, AdminController.updateUserRole); // PUT /admin/users/:id/role
router.delete("/:id", isAuthMiddleware, AdminController.deleteUser); // DELETE /admin/users/:id
router.post("/assign", AdminController.assignUserToClinic); // POST /admin/assign

module.exports = router;
