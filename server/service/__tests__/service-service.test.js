const ServiceTypeModel = require("../../models/service/servicesTypes-model");
const ServiceModel = require("../../models/service/services-model");
const ServiceService = require("../service-service");

jest.mock("../../models/service/servicesTypes-model");
jest.mock("../../models/service/services-model");

describe("ServiceService", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("getAllTypeServices", () => {
    test("Должен вернуть список типов услуг", async () => {
      const mockTypes = [
        { id: 1, name: "Вакцинация" },
        { id: 2, name: "Хирургия" },
      ];

      ServiceTypeModel.findAll.mockResolvedValue(mockTypes);

      const result = await ServiceService.getAllTypeServices();

      expect(ServiceTypeModel.findAll).toHaveBeenCalledTimes(1);
      expect(result).toEqual(mockTypes);
    });
  });

  describe("getServicesByTypeId", () => {
    test("Должен вернуть сервис по id", async () => {
      const typeId = 5;
      const mockServiceTypes = { id: 5, name: "Хирургия" };
      const mockServices = [
        { id: 1, name: "Удаление зуба", servicesTypeId: 5 },
        { id: 2, name: "Операция", servicesTypeId: 5 },
      ];

      ServiceTypeModel.findByPk.mockResolvedValue(mockServiceTypes);
      ServiceModel.findAll.mockResolvedValue(mockServices);

      const result = await ServiceService.getServicesByTypeId(typeId);

      expect(ServiceTypeModel.findByPk).toHaveBeenCalledTimes(1);
      expect(ServiceTypeModel.findByPk).toHaveBeenCalledWith(typeId);

      expect(ServiceModel.findAll).toHaveBeenCalledTimes(1);
      expect(ServiceModel.findAll).toHaveBeenCalledWith({
        where: { servicesTypeId: typeId },
      });

      expect(result).toEqual({
        serviceType: mockServiceTypes,
        services: mockServices,
      });
    });
  });
});
