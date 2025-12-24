const ScheduleService = require("../service/sсhedule-service");

class ScheduleController {
  async getVetSchedule(req, res, next) {
    try {
      const vetId = req.params.vetId;
      const schedule = await ScheduleService.getVetSchedule(vetId);
      return res.json(schedule);
    } catch (e) {
      next(e);
    }
  }

  async setDaySchedule(req, res, next) {
    try {
      const { vetId, weekday, startTime, endTime, isDayOff } = req.body;
      const schedule = await ScheduleService.setDaySchedule({
        vetId,
        weekday,
        startTime,
        endTime,
        isDayOff,
      });
      return res.json(schedule);
    } catch (e) {
      next(e);
    }
  }

  async setDefaultSchedule(req, res, next) {
    try {
      const { vetId } = req.body;
      await ScheduleService.setDefaultSchedule(vetId);
      return res.json({ message: "Расписание по умолчанию установлено" });
    } catch (e) {
      next(e);
    }
  }

  async setFullSchedule(req, res, next) {
    try {
      const { vetId } = req.params;
      const scheduleList = req.body;

      const updated = await ScheduleService.setFullSchedule(
        vetId,
        scheduleList,
      );
      return res.json(updated);
    } catch (e) {
      next(e);
    }
  }

  async getMySchedule(req, res, next) {
    try {
      const vetId = req.user.id;
      const schedule = await ScheduleService.getScheduleForCurrentVet(vetId);
      return res.json(schedule);
    } catch (e) {
      next(e);
    }
  }
}

module.exports = new ScheduleController();
