jest.mock("../../models/appointment/appointment-model");
jest.mock("../../models/vet/schedule-model");
jest.mock("../../models/pet/pet-model");
jest.mock("../../models/service/services-model");
jest.mock("../../models/user/user-model");

const AppointmentModel = require("../../models/appointment/appointment-model");
const ScheduleModel = require("../../models/vet/schedule-model");

const appointmentService = require("../appointment-service");

describe("AppointmentService", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("getAvailableSlots", () => {
    test("Должен вернуть пустой массив, если день выходной", async () => {
      ScheduleModel.findOne.mockResolvedValue({
        isDayOff: true,
      });

      const result = await appointmentService.getAvailableSlots(
        1,
        "2025-01-20",
      );

      expect(result).toEqual([]);
      expect(AppointmentModel.findAll).not.toHaveBeenCalled();
    });

    test("Должен вернуть пустой массив, если расписание не найдено", async () => {
      ScheduleModel.findOne.mockResolvedValue(null);

      const result = await appointmentService.getAvailableSlots(
        1,
        "2025-01-20",
      );

      expect(result).toEqual([]);
    });

    test("Должен вернуть доступные слоты с учётом занятых", async () => {
      const vetId = 1;
      const date = "2025-01-20";

      ScheduleModel.findOne.mockResolvedValue({
        vetId,
        weekday: 1,
        startTime: "09:00:00",
        endTime: "11:00:00",
        isDayOff: false,
      });

      AppointmentModel.findAll.mockResolvedValue([
        { appointmentDate: "2025-01-20T09:30:00" },
      ]);

      const result = await appointmentService.getAvailableSlots(
        vetId,
        date,
        30,
      );

      expect(result).toEqual(["09:00", "10:00", "10:30"]);
    });
  });

  describe("createAppointment", () => {
    test("Должен выбросить ошибку, если время занято", async () => {
      AppointmentModel.findOne.mockResolvedValue({ id: 1 });

      await expect(
        appointmentService.createAppointment({
          vetId: 1,
          appointmentDate: "2025-01-20",
          appointmentTime: "10:30",
        }),
      ).rejects.toThrow("Выбранное время уже занято");
    });

    test("Должен создать запись на приём", async () => {
      AppointmentModel.findOne.mockResolvedValue(null);
      AppointmentModel.create.mockResolvedValue({ id: 1 });

      const data = {
        clientId: 1,
        petId: 2,
        serviceTypeId: 3,
        serviceId: 4,
        vetId: 5,
        appointmentDate: "2025-01-20",
        appointmentTime: "10:30",
        description: "Осмотр",
        userId: 1,
      };

      const result = await appointmentService.createAppointment(data);

      expect(AppointmentModel.create).toHaveBeenCalledTimes(1);
      expect(result).toEqual({ id: 1 });
    });
  });

  describe("getAppointmentsByUser", () => {
    test("Должен вернуть записи пользователя", async () => {
      AppointmentModel.findAll.mockResolvedValue([{ id: 1 }, { id: 2 }]);

      const result = await appointmentService.getAppointmentsByUser(1);

      expect(AppointmentModel.findAll).toHaveBeenCalledWith({
        where: { clientId: 1 },
        order: [["appointmentDate", "DESC"]],
      });

      expect(result).toHaveLength(2);
    });
  });

  describe("deleteUserAppointment", () => {
    test("Должен выбросить ошибку, если запись не найдена", async () => {
      AppointmentModel.findOne.mockResolvedValue(null);

      await expect(
        appointmentService.deleteUserAppointment(1, 2),
      ).rejects.toThrow(
        "Вы не можете удалить эту запись либо она не существует",
      );
    });

    test("Должен удалить запись пользователя", async () => {
      const destroyMock = jest.fn();

      AppointmentModel.findOne.mockResolvedValue({
        destroy: destroyMock,
      });

      const result = await appointmentService.deleteUserAppointment(1, 2);

      expect(destroyMock).toHaveBeenCalledTimes(1);
      expect(result).toEqual({ message: "Запись успешно удалена" });
    });
  });

  describe("getAppointmentsByVet", () => {
    test("Должен вернуть записи врача", async () => {
      AppointmentModel.findAll.mockResolvedValue([{ id: 1 }]);

      const result = await appointmentService.getAppointmentsByVet(1);

      expect(AppointmentModel.findAll).toHaveBeenCalled();
      expect(result).toEqual([{ id: 1 }]);
    });
  });

  describe("getAllAppointments", () => {
    test("Должен вернуть все записи", async () => {
      AppointmentModel.findAll.mockResolvedValue([{ id: 1 }, { id: 2 }]);

      const result = await appointmentService.getAllAppointments();

      expect(AppointmentModel.findAll).toHaveBeenCalled();
      expect(result).toHaveLength(2);
    });
  });
});
