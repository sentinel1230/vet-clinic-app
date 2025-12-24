const router = require("express").Router();

const ScheduleController = require("../controller/schedule-controller");
const isAuthMiddleware = require("../middlewares/isAuth-middleware");

router.get("/me", isAuthMiddleware, ScheduleController.getMySchedule);
router.get("/:vetId", isAuthMiddleware, ScheduleController.getVetSchedule);
router.post("/", isAuthMiddleware, ScheduleController.setDaySchedule);
router.put("/:vetId", isAuthMiddleware, ScheduleController.setFullSchedule);
router.post(
  "/default",
  isAuthMiddleware,
  ScheduleController.setDefaultSchedule,
);

module.exports = router;
