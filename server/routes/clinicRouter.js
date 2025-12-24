const router = require("express").Router();

const ClinicController = require("../controller/clinic-controller");
const isAuthMiddleware = require("../middlewares/isAuth-middleware");

router.get("/", ClinicController.getAllClinics);
router.post("/", isAuthMiddleware, ClinicController.createOrUpdateClinic);
router.put("/:id", isAuthMiddleware, ClinicController.createOrUpdateClinic);
router.delete("/:id", isAuthMiddleware, ClinicController.deleteClinic);

module.exports = router;
