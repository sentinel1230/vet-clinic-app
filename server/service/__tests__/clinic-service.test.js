const ClinicService = require("../clinic-service");
const ClinicModel = require("../../models/clinic/clinic");
const ApiError = require("../../exceptions/api-error");

jest.mock("../../models/clinic/clinic");
jest.mock("../../exceptions/api-error");

describe("ClinicService", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("createOrUpdateClinic", () => {
    const mockData = {
      name: "Test Clinic",
      location: "Test Location",
      info: "Test Info",
      phone: "1234567890",
      workingHours: "9-18",
      image: "test.jpg",
    };

    it("должен создать новую клинику если id не передан", async () => {
      const mockClinic = { id: 1, ...mockData };
      ClinicModel.create.mockResolvedValue(mockClinic);

      const result = await ClinicService.createOrUpdateClinic(mockData);

      expect(ClinicModel.create).toHaveBeenCalledWith(mockData);
      expect(result).toEqual(mockClinic);
    });

    it("должен обновить существующую клинику если id передан", async () => {
      const mockClinic = {
        id: 1,
        ...mockData,
        update: jest.fn().mockResolvedValue(true),
      };
      ClinicModel.findByPk.mockResolvedValue(mockClinic);

      const updateData = { id: 1, ...mockData };
      const result = await ClinicService.createOrUpdateClinic(updateData);

      expect(ClinicModel.findByPk).toHaveBeenCalledWith(1);
      expect(mockClinic.update).toHaveBeenCalledWith(mockData);
      expect(result).toEqual(mockClinic);
    });

    it("должен выбросить ошибку если клиника для обновления не найдена", async () => {
      ClinicModel.findByPk.mockResolvedValue(null);
      ApiError.BadRequest.mockReturnValue(new Error("Клиника не найдена"));

      await expect(
        ClinicService.createOrUpdateClinic({ id: 999, ...mockData }),
      ).rejects.toThrow("Клиника не найдена");

      expect(ApiError.BadRequest).toHaveBeenCalledWith("Клиника не найдена");
    });
  });

  describe("deleteClinic", () => {
    it("должен удалить клинику по id", async () => {
      const mockClinic = {
        id: 1,
        destroy: jest.fn().mockResolvedValue(true),
      };
      ClinicModel.findByPk.mockResolvedValue(mockClinic);

      const result = await ClinicService.deleteClinic(1);

      expect(ClinicModel.findByPk).toHaveBeenCalledWith(1);
      expect(mockClinic.destroy).toHaveBeenCalled();
      expect(result).toEqual({ message: "Клиника успешно удалена" });
    });

    it("должен выбросить ошибку если клиника не найдена", async () => {
      ClinicModel.findByPk.mockResolvedValue(null);
      ApiError.BadRequest.mockReturnValue(new Error("Клиника не найдена"));

      await expect(ClinicService.deleteClinic(999)).rejects.toThrow(
        "Клиника не найдена",
      );

      expect(ApiError.BadRequest).toHaveBeenCalledWith("Клиника не найдена");
    });
  });

  describe("getAllClinics", () => {
    it("должен вернуть все клиники", async () => {
      const mockClinics = [
        { id: 1, name: "Clinic 1" },
        { id: 2, name: "Clinic 2" },
      ];
      ClinicModel.findAll.mockResolvedValue(mockClinics);

      const result = await ClinicService.getAllClinics();

      expect(ClinicModel.findAll).toHaveBeenCalled();
      expect(result).toEqual(mockClinics);
    });

    it("должен вернуть пустой массив если клиник нет", async () => {
      ClinicModel.findAll.mockResolvedValue([]);

      const result = await ClinicService.getAllClinics();

      expect(result).toEqual([]);
    });
  });
});
