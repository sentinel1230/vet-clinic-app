const ServicesTypeModel = require("../../models/service/servicesTypes-model");
const VetServicesTypeModel = require("../../models/vet/vet-servicesTypes-model");
const UserModel = require("../../models/user/user-model");
const VetService = require("../vet-service");

jest.mock("../../models/service/servicesTypes-model");
jest.mock("../../models/vet/vet-servicesTypes-model");
jest.mock("../../models/user/user-model");

describe("VetService", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("setVet", () => {
    test("Должен выбросить ошибку, если ветеринар по id не найден", async () => {
      const vetId = 3;
      process.env.ROLE_VET = "ROLE_VET";

      UserModel.findOne.mockResolvedValue(null);

      await expect(VetService.setVet(vetId)).rejects.toThrow(
        `Ветеринар с id ${vetId} не найден`,
      );

      expect(UserModel.findOne).toHaveBeenCalledTimes(1);
      expect(UserModel.findOne).toHaveBeenCalledWith(
        expect.objectContaining({
          where: { id: vetId, role: process.env.ROLE_VET },
        }),
      );
    });

    test("Должен выбросить ошибку, если услуга по id не найдена", async () => {
      const vetId = 3;
      const servicesTypeId = 8;

      UserModel.findOne.mockResolvedValue({ id: vetId });

      ServicesTypeModel.findByPk.mockResolvedValue(null);

      await expect(VetService.setVet(vetId, servicesTypeId)).rejects.toThrow(
        `Услуга с id ${servicesTypeId} не найдена`,
      );

      expect(UserModel.findOne).toHaveBeenCalledTimes(1);

      expect(ServicesTypeModel.findByPk).toHaveBeenCalledTimes(1);
      expect(ServicesTypeModel.findByPk).toHaveBeenCalledWith(servicesTypeId);
    });

    test("Должен обновить услугу ветеринару, если запись уже существует", async () => {
      const vetId = 1;
      const servicesTypeId = 2;
      const workExperience = 5;
      const resume = "Обновлённое резюме";

      process.env.ROLE_VET = "ROLE_VET";

      UserModel.findOne.mockResolvedValue({ id: vetId });
      ServicesTypeModel.findByPk.mockResolvedValue({ id: servicesTypeId });

      const existingVetService = {
        vetId,
        servicesTypeId,
        workExperience: 3,
        resume: "Старое резюме",
      };

      const updatedVetService = {
        vetId,
        servicesTypeId,
        workExperience,
        resume,
      };

      VetServicesTypeModel.findOne
        .mockResolvedValueOnce(existingVetService)
        .mockResolvedValueOnce(updatedVetService);

      VetServicesTypeModel.update.mockResolvedValue([1]);

      const result = await VetService.setVet(
        vetId,
        servicesTypeId,
        workExperience,
        resume,
      );

      expect(VetServicesTypeModel.update).toHaveBeenCalledTimes(1);
      expect(VetServicesTypeModel.update).toHaveBeenCalledWith(
        { workExperience, resume },
        { where: { vetId, servicesTypeId } },
      );

      expect(VetServicesTypeModel.create).not.toHaveBeenCalled();
      expect(result).toEqual(updatedVetService);
    });

    test("Должен создать услугу ветеринару, если записи не существует", async () => {
      const vetId = 1;
      const servicesTypeId = 2;
      const workExperience = 5;
      const resume = "Созданное резюме";

      process.env.ROLE_VET = "ROLE_VET";

      UserModel.findOne.mockResolvedValue({ id: vetId });
      ServicesTypeModel.findByPk.mockResolvedValue({ id: servicesTypeId });
      VetServicesTypeModel.findOne.mockResolvedValue(null);

      const createdVetService = {
        vetId,
        servicesTypeId,
        workExperience,
        resume,
      };

      VetServicesTypeModel.create.mockResolvedValue(createdVetService);

      const result = await VetService.setVet(
        vetId,
        servicesTypeId,
        workExperience,
        resume,
      );

      expect(VetServicesTypeModel.update).not.toHaveBeenCalled();

      expect(VetServicesTypeModel.create).toHaveBeenCalledTimes(1);
      expect(VetServicesTypeModel.create).toHaveBeenCalledWith({
        vetId,
        servicesTypeId,
        workExperience,
        resume,
      });

      expect(result).toEqual(createdVetService);
    });
  });

  describe("getAllServicesTypesByVetId", () => {
    test("Должно вернуть все типы услуг по id ветеринара", async () => {
      const vetId = 4;

      const mockData = [
        {
          servicesTypeId: 2,
          workExperience: 5,
          resume: "Резюме ветеринара",
          servicesType: {
            servicesTypeName: "Вакцинация",
            servicesTypeDescription: "Описание вакцинации",
          },
        },
      ];

      VetServicesTypeModel.findAll.mockResolvedValue(mockData);

      const result = await VetService.getAllServicesTypesByVetId(vetId);

      expect(VetServicesTypeModel.findAll).toHaveBeenCalledTimes(1);
      expect(VetServicesTypeModel.findAll).toHaveBeenCalledWith({
        where: { vetId },
        include: [
          expect.objectContaining({
            as: "servicesType",
          }),
        ],
      });

      expect(result).toHaveLength(1);
      expect(result).toEqual([
        {
          servicesTypeId: 2,
          servicesTypeName: "Вакцинация",
          servicesTypeDescription: "Описание вакцинации",
          workExperience: 5,
          resume: "Резюме ветеринара",
        },
      ]);
    });

    test("Должен выбросить ошибку, если услуги для ветеринара не найдены", async () => {
      const vetId = 5;

      VetServicesTypeModel.findAll.mockResolvedValue([]);

      await expect(
        VetService.getAllServicesTypesByVetId(vetId),
      ).rejects.toThrow(`Услуги для ветеринара с id ${vetId} не найдены`);

      expect(VetServicesTypeModel.findAll).toHaveBeenCalledTimes(1);
      expect(VetServicesTypeModel.findAll).toHaveBeenCalledWith(
        expect.objectContaining({
          where: { vetId },
        }),
      );
    });
  });

  describe("getVetsByServiceTypeId", () => {
    test("Должен найти всех ветеринаров, предоставляющих эту услугу", async () => {
      const servicesTypeId = 2;
      const mockData = [
        {
          servicesTypeId: servicesTypeId,
          workExperience: 5,
          resume: "Резюме ветеринара",
          vet: {
            id: 3,
            email: "test@gmail.com",
            profileImage: "link",
            role: "ROLE_VET",
          },
        },
      ];

      VetServicesTypeModel.findAll.mockResolvedValue(mockData);

      const result = await VetService.getVetsByServiceTypeId(servicesTypeId);

      expect(VetServicesTypeModel.findAll).toHaveBeenCalledTimes(1);
      expect(VetServicesTypeModel.findAll).toHaveBeenCalledWith({
        where: { servicesTypeId },
        include: [
          expect.objectContaining({
            as: "vet",
          }),
        ],
      });

      expect(result).toHaveLength(1);
      expect(result).toEqual([
        {
          vetId: 3,
          email: "test@gmail.com",
          profileImage: "link",
          servicesTypeId: 2,
          workExperience: 5,
          resume: "Резюме ветеринара",
        },
      ]);
    });
  });
});
