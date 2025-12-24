const router = require("express").Router();
const ServiceController = require("../controller/service-controller");

router.get("/types", ServiceController.getAllTypeServices);
router.get("/type/:id", ServiceController.getServicesByTypeId);

module.exports = router;
