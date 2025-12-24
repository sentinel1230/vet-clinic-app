const router = require("express").Router();
const VetController = require("../controller/vet-controller");
const isAuthMiddleware = require("../middlewares/isAuth-middleware");

router.post("/resume", isAuthMiddleware, VetController.setVet);
router.get("/resumes", isAuthMiddleware, VetController.getAllVetResumes);
router.get("/by-type/:servicesTypeId", VetController.getVetsByServiceType);

module.exports = router;
