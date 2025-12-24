const ScheduleModel = require("../models/vet/schedule-model");
const AppointmentModel = require("../models/appointment/appointment-model");
const { Op } = require("sequelize");
const {
  format,
  addMinutes,
  isBefore,
  startOfMinute,
  setHours,
  setMinutes,
  setSeconds,
} = require("date-fns");
const ApiError = require("../exceptions/api-error");

const Pet = require("../models/pet/pet-model");
const Services = require("../models/service/services-model");
const User = require("../models/user/user-model");

class AppointmentService {
  async getAvailableSlots(vetId, date, serviceDurationMinutes = 30) {
    const weekday = new Date(date).getDay();
    const schedule = await ScheduleModel.findOne({ where: { vetId, weekday } });

    if (!schedule || schedule.isDayOff) return [];

    const baseDate = new Date(date);

    const [startH, startM] = schedule.startTime.split(":");
    const [endH, endM] = schedule.endTime.split(":");

    const start = setSeconds(
      setMinutes(setHours(baseDate, +startH), +startM),
      0,
    );
    const end = setSeconds(setMinutes(setHours(baseDate, +endH), +endM), 0);

    const appointments = await AppointmentModel.findAll({
      where: {
        vetId,
        appointmentDate: {
          [Op.between]: [
            new Date(`${date}T00:00:00`),
            new Date(`${date}T23:59:59`),
          ],
        },
      },
    });

    const bookedTimestamps = appointments.map((app) =>
      startOfMinute(new Date(app.appointmentDate)).getTime(),
    );

    const available = [];
    let current = startOfMinute(start);

    while (isBefore(current, end)) {
      const currentTimestamp = current.getTime();
      const timeStr = format(current, "HH:mm");

      if (!bookedTimestamps.includes(currentTimestamp)) {
        available.push(timeStr);
      }

      current = addMinutes(current, serviceDurationMinutes);
    }

    return available;
  }

  async createAppointment({
    clientId,
    petId,
    serviceTypeId,
    serviceId,
    vetId,
    appointmentDate,
    appointmentTime,
    description,
    userId,
  }) {
    const fullDate = startOfMinute(
      new Date(`${appointmentDate}T${appointmentTime}:00`),
    );

    const existing = await AppointmentModel.findOne({
      where: { vetId, appointmentDate: fullDate },
    });

    if (existing) throw ApiError.BadRequest("Выбранное время уже занято");

    return await AppointmentModel.create({
      clientId,
      petId,
      serviceTypeId,
      serviceId,
      vetId,
      appointmentDate: fullDate,
      description,
      userId,
    });
  }

  async getAppointmentsByUser(userId) {
    return await AppointmentModel.findAll({
      where: { clientId: userId },
      order: [["appointmentDate", "DESC"]],
    });
  }

  async deleteUserAppointment(appointmentId, userId) {
    const appointment = await AppointmentModel.findOne({
      where: {
        id: appointmentId,
        clientId: userId,
      },
    });

    if (!appointment) {
      throw ApiError.BadRequest(
        "Вы не можете удалить эту запись либо она не существует",
      );
    }

    await appointment.destroy();
    return { message: "Запись успешно удалена" };
  }

  async getAppointmentsByVet(vetId) {
    return await AppointmentModel.findAll({
      where: { vetId },
      include: [
        {
          model: User,
          as: "client",
          attributes: ["id", "email"],
        },
        {
          model: Pet,
          as: "pet",
          attributes: ["id", "name", "breed"],
        },
        {
          model: Services,
          as: "service",
          attributes: ["id", "serviceName"],
        },
      ],
      order: [["appointmentDate", "ASC"]],
    });
  }

  async getAllAppointments() {
    return await AppointmentModel.findAll({
      include: [
        {
          model: User,
          as: "client",
          attributes: ["id", "email"],
        },
        {
          model: Pet,
          as: "pet",
          attributes: ["id", "name", "breed"],
        },
        {
          model: Services,
          as: "service",
          attributes: ["id", "serviceName"],
        },
      ],
      order: [["appointmentDate", "ASC"]],
    });
  }
}

module.exports = new AppointmentService();
