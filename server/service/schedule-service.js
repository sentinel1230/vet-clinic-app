const ScheduleModel = require("../models/vet/schedule-model");
const ApiError = require("../exceptions/api-error");

class ScheduleService {
  async getVetSchedule(vetId) {
    return await ScheduleModel.findAll({ where: { vetId } });
  }

  async setDaySchedule({ vetId, weekday, startTime, endTime, isDayOff }) {
    const start = new Date(`1970-01-01T${startTime}`);
    const end = new Date(`1970-01-01T${endTime}`);

    if (!isDayOff && start >= end) {
      throw ApiError.BadRequest(
        "Время начала должно быть раньше времени окончания",
      );
    }

    let existing = await ScheduleModel.findOne({ where: { vetId, weekday } });

    if (existing) {
      await existing.update({ startTime, endTime, isDayOff });
      return existing;
    }

    return await ScheduleModel.create({
      vetId,
      weekday,
      startTime,
      endTime,
      isDayOff,
    });
  }

  async setDefaultSchedule(vetId) {
    const defaultSchedule = [];

    for (let weekday = 1; weekday <= 6; weekday++) {
      defaultSchedule.push({
        vetId,
        weekday,
        startTime: "09:00:00",
        endTime: "19:00:00",
        isDayOff: false,
      });
    }

    defaultSchedule.push({
      vetId,
      weekday: 0,
      startTime: "00:00:00",
      endTime: "00:00:00",
      isDayOff: true,
    });

    await ScheduleModel.bulkCreate(defaultSchedule, { ignoreDuplicates: true });
  }

  async clearVetSchedule(vetId) {
    await ScheduleModel.destroy({ where: { vetId } });
  }

  async setFullSchedule(vetId, scheduleList) {
    const result = [];

    for (const entry of scheduleList) {
      const { weekday, startTime, endTime, isDayOff } = entry;

      let existing = await ScheduleModel.findOne({ where: { vetId, weekday } });

      if (existing) {
        await existing.update({ startTime, endTime, isDayOff });
        result.push(existing);
      } else {
        const created = await ScheduleModel.create({
          vetId,
          weekday,
          startTime,
          endTime,
          isDayOff,
        });
        result.push(created);
      }
    }

    return result;
  }

  async getScheduleForCurrentVet(vetId) {
    return await ScheduleModel.findAll({ where: { vetId } });
  }
}

module.exports = new ScheduleService();
