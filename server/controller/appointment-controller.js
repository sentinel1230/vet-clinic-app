const AppointmentService = require("../service/appointment-service");

class AppointmentController {
  async getAvailableSlots(req, res, next) {
    try {
      const { vetId } = req.params;
      const { date } = req.query;
      const slots = await AppointmentService.getAvailableSlots(vetId, date);
      return res.json(slots);
    } catch (e) {
      next(e);
    }
  }

  async createAppointment(req, res, next) {
    try {
      const userId = req.user.id;

      const data = {
        ...req.body,
        userId,
        clientId: userId, // <--- добавь эту строку!
      };

      const appointment = await AppointmentService.createAppointment(data);
      return res.json(appointment);
    } catch (e) {
      next(e);
    }
  }

  async getUserAppointments(req, res, next) {
    try {
      const userId = req.user.id;
      const appointments =
        await AppointmentService.getAppointmentsByUser(userId);
      return res.json(appointments);
    } catch (e) {
      next(e);
    }
  }

  async deleteUserAppointment(req, res, next) {
    try {
      const userId = req.user.id;
      const { id } = req.params;

      const result = await AppointmentService.deleteUserAppointment(id, userId);
      return res.json(result);
    } catch (e) {
      next(e);
    }
  }

  async getAppointmentsByVet(req, res, next) {
    try {
      const vetId = req.user.id;
      const appointments = await AppointmentService.getAppointmentsByVet(vetId);
      res.json(appointments);
    } catch (e) {
      next(e);
    }
  }

  async getAllAppointments(req, res, next) {
    try {
      const appointments = await AppointmentService.getAllAppointments();
      return res.json(appointments);
    } catch (e) {
      next(e);
    }
  }
}

module.exports = new AppointmentController();
