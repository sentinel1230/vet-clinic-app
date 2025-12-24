const router = require("express").Router();

const AppointmentController = require("../controller/appointment-controller");
const isAuthMiddleware = require("../middlewares/isAuth-middleware");

router.get(
  "/slots/:vetId",
  isAuthMiddleware,
  AppointmentController.getAvailableSlots,
); // ?date=2025-06-21
router.post("/", isAuthMiddleware, AppointmentController.createAppointment);

router.get(
  "/user",
  isAuthMiddleware,
  AppointmentController.getUserAppointments,
);
router.delete(
  "/:id",
  isAuthMiddleware,
  AppointmentController.deleteUserAppointment,
);

router.get(
  "/vet",
  isAuthMiddleware,
  AppointmentController.getAppointmentsByVet,
);
router.get("/", AppointmentController.getAllAppointments);

module.exports = router;
