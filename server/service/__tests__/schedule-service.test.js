jest.mock("../../models/vet/schedule-model");

const ScheduleModel = require("../../models/vet/schedule-model");

const scheduleService = require("../schedule-service");

describe("ScheduleService", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("getVetSchedule", () => {
    test("Должен найти расписание врача по vetId", async () => {
      const vetId = 1;
      const mockScheduleData = [
        {
          id: 1,
          vetId: vetId,
          weekDay: 1,
          startTime: "9:30:00",
          endTime: "18:30:00",
          isDayOff: false,
        },
      ];

      ScheduleModel.findAll.mockResolvedValue(mockScheduleData);

      const result = await scheduleService.getVetSchedule(vetId);

      expect(ScheduleModel.findAll).toHaveBeenCalledTimes(1);
      expect(ScheduleModel.findAll).toHaveBeenCalledWith({ where: { vetId } });

      expect(result).toEqual(mockScheduleData);
    });
  });

  describe("setDaySchedule", () => {
    test("Должен выбросить ошибку, если startTime = endTime", async () => {
      const mockData = {
        vetId: 1,
        weekDay: 2,
        startTime: "09:30:00",
        endTime: "09:30:00",
        isDayOff: false,
      };

      await expect(scheduleService.setDaySchedule(mockData)).rejects.toThrow(
        "Время начала должно быть раньше времени окончания",
      );
    });

    test("Должен выбросить ошибку, если startTime > endTime", async () => {
      const mockData = {
        vetId: 1,
        weekDay: 2,
        startTime: "16:30:00",
        endTime: "08:30:00",
        isDayOff: false,
      };

      await expect(scheduleService.setDaySchedule(mockData)).rejects.toThrow(
        "Время начала должно быть раньше времени окончания",
      );
    });

    test("Должен обновить существующие расписание", async () => {
      const newMockScheduleData = {
        vetId: 1,
        weekday: 2,
        startTime: "09:30:00",
        endTime: "16:30:00",
        isDayOff: false,
      };

      const existingMockScheduleData = {
        vetId: 1,
        weekday: 2,
        startTime: "08:30:00",
        endTime: "18:30:00",
        isDayOff: false,
        update: jest.fn().mockImplementation(function (data) {
          Object.assign(this, data);
          return Promise.resolve(this);
        }),
      };

      ScheduleModel.findOne.mockResolvedValue(existingMockScheduleData);

      const result = await scheduleService.setDaySchedule(newMockScheduleData);

      expect(ScheduleModel.findOne).toHaveBeenCalledTimes(1);
      expect(ScheduleModel.findOne).toHaveBeenCalledWith({
        where: {
          vetId: newMockScheduleData.vetId,
          weekday: newMockScheduleData.weekday,
        },
      });

      expect(existingMockScheduleData.update).toHaveBeenCalledTimes(1);
      expect(existingMockScheduleData.update).toHaveBeenCalledWith({
        startTime: newMockScheduleData.startTime,
        endTime: newMockScheduleData.endTime,
        isDayOff: newMockScheduleData.isDayOff,
      });

      expect(result).toEqual(
        expect.objectContaining({
          startTime: newMockScheduleData.startTime,
          endTime: newMockScheduleData.endTime,
          isDayOff: newMockScheduleData.isDayOff,
        }),
      );

      expect(ScheduleModel.create).not.toHaveBeenCalled();
    });

    test("Должен создать расписание", async () => {
      const newMockScheduleData = {
        vetId: 1,
        weekday: 2,
        startTime: "09:30:00",
        endTime: "16:30:00",
        isDayOff: false,
      };

      ScheduleModel.findOne.mockResolvedValue(null);
      ScheduleModel.create.mockResolvedValue(newMockScheduleData);

      const result = await scheduleService.setDaySchedule(newMockScheduleData);

      expect(ScheduleModel.findOne).toHaveBeenCalledTimes(1);
      expect(ScheduleModel.findOne).toHaveBeenCalledWith({
        where: {
          vetId: newMockScheduleData.vetId,
          weekday: newMockScheduleData.weekday,
        },
      });

      expect(ScheduleModel.create).toHaveBeenCalledTimes(1);
      expect(ScheduleModel.create).toHaveBeenCalledWith({
        vetId: newMockScheduleData.vetId,
        weekday: newMockScheduleData.weekday,
        startTime: newMockScheduleData.startTime,
        endTime: newMockScheduleData.endTime,
        isDayOff: newMockScheduleData.isDayOff,
      });

      expect(result).toEqual(
        expect.objectContaining({
          vetId: newMockScheduleData.vetId,
          weekday: newMockScheduleData.weekday,
        }),
      );
    });
  });

  describe("setDefaultSchedule", () => {
    test("Должен заполнить расписание на неделю по умолчанию", async () => {
      const vetId = 1;

      const expectedSchedule = [
        {
          vetId,
          weekday: 1,
          startTime: "09:00:00",
          endTime: "19:00:00",
          isDayOff: false,
        },
        {
          vetId,
          weekday: 2,
          startTime: "09:00:00",
          endTime: "19:00:00",
          isDayOff: false,
        },
        {
          vetId,
          weekday: 3,
          startTime: "09:00:00",
          endTime: "19:00:00",
          isDayOff: false,
        },
        {
          vetId,
          weekday: 4,
          startTime: "09:00:00",
          endTime: "19:00:00",
          isDayOff: false,
        },
        {
          vetId,
          weekday: 5,
          startTime: "09:00:00",
          endTime: "19:00:00",
          isDayOff: false,
        },
        {
          vetId,
          weekday: 6,
          startTime: "09:00:00",
          endTime: "19:00:00",
          isDayOff: false,
        },
        {
          vetId,
          weekday: 0,
          startTime: "00:00:00",
          endTime: "00:00:00",
          isDayOff: true,
        },
      ];

      ScheduleModel.bulkCreate.mockResolvedValue(undefined);

      await scheduleService.setDefaultSchedule(vetId);

      expect(ScheduleModel.bulkCreate).toHaveBeenCalledTimes(1);

      expect(ScheduleModel.bulkCreate).toHaveBeenCalledWith(expectedSchedule, {
        ignoreDuplicates: true,
      });
    });
  });

  describe("clearVetSchedule", () => {
    test("Должен очистить расписание по vetId", async () => {
      const vetId = 1;

      ScheduleModel.destroy.mockResolvedValue(true);

      await scheduleService.clearVetSchedule(vetId);

      expect(ScheduleModel.destroy).toHaveBeenCalledTimes(1);
      expect(ScheduleModel.destroy).toHaveBeenCalledWith({ where: { vetId } });
    });
  });

  describe("setFullSchedule", () => {
    test("Должен обновить все существующие записи", async () => {
      const vetId = 1;

      const scheduleList = [
        { weekday: 1, startTime: "09:00", endTime: "18:00", isDayOff: false },
        { weekday: 2, startTime: "10:00", endTime: "17:00", isDayOff: false },
      ];

      const existingRecord = {
        update: jest.fn().mockResolvedValue(true),
      };

      ScheduleModel.findOne.mockResolvedValue(existingRecord);

      const result = await scheduleService.setFullSchedule(vetId, scheduleList);

      expect(ScheduleModel.findOne).toHaveBeenCalledTimes(2);
      expect(existingRecord.update).toHaveBeenCalledTimes(2);
      expect(ScheduleModel.create).not.toHaveBeenCalled();

      expect(result).toHaveLength(2);
      expect(result[0]).toBe(existingRecord);
    });

    test("Должен создать записи", async () => {
      const vetId = 1;

      const scheduleList = [
        { weekday: 1, startTime: "09:00", endTime: "18:00", isDayOff: false },
        { weekdayay: 2, startTime: "10:00", endTime: "17:00", isDayOff: false },
      ];

      ScheduleModel.findOne.mockResolvedValue(null);

      const createdRecord = { id: 1 };
      ScheduleModel.create.mockResolvedValue(createdRecord);

      const result = await scheduleService.setFullSchedule(vetId, scheduleList);

      expect(ScheduleModel.findOne).toHaveBeenCalledTimes(2);
      expect(ScheduleModel.create).toHaveBeenCalledTimes(2);
      expect(result).toEqual([createdRecord, createdRecord]);
    });
  });

  describe("getScheduleForCurrentVet", () => {
    test("Должен вывести расписание по vetID", async () => {
      const vetId = 1;

      ScheduleModel.findAll.mockResolvedValue(true);

      await scheduleService.getScheduleForCurrentVet(vetId);

      expect(ScheduleModel.findAll).toHaveBeenCalledTimes(1);
      expect(ScheduleModel.findAll).toHaveBeenCalledWith({ where: { vetId } });
    });
  });
});
