const router = require("express").Router();

const userRouter = require("./userRouter");
const petRouter = require("./petRouter");
const vetRouter = require("./vetRouter");
const adminRouter = require("./adminRouter");
const serviceRouter = require("./serviceRouter");
const clinicRouter = require("./clinicRouter");
const scheduleRouter = require("./scheduleRouter");
const appointmentRouter = require("./appointmentRouter");

router.use("/user", userRouter);
router.use("/pet", petRouter);
router.use("/vet", vetRouter);
router.use("/admin", adminRouter);
router.use("/services", serviceRouter);
router.use("/clinic", clinicRouter);
router.use("/schedule", scheduleRouter);
router.use("/appointment", appointmentRouter);

module.exports = router;
