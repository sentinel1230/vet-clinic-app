const PetModel = require("../../models/pet/pet-model");
const PetService = require("../pet-service");

jest.mock("../../models/pet/pet-model");

describe("PetService", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("createPet", () => {
    test("Должен создать питомца", async () => {
      const mockPetData = {
        name: "Барсик",
        type: "Кот",
        breed: "Сибирский",
        age: 3,
        weight: 5.4,
        commonInfo: "Здоров",
        userId: 10,
      };

      const mockCreatedPet = { id: 1, ...mockPetData };

      PetModel.create.mockResolvedValue(mockCreatedPet);

      const result = await PetService.createPet(mockPetData);

      expect(PetModel.create).toHaveBeenCalledTimes(1);
      expect(PetModel.create).toHaveBeenCalledWith({
        name: "Барсик",
        type: "Кот",
        breed: "Сибирский",
        age: 3,
        weight: 5.4,
        commonInfo: "Здоров",
        userId: 10,
      });

      expect(result).toEqual(mockCreatedPet);
    });

    test("Должен выбросить ошибку если не указан ID пользователя", async () => {
      const badData = { name: "Барсик", type: "Кот" };
      await expect(PetService.createPet(badData)).rejects.toThrow(
        "Не указан ID пользователя",
      );
    });

    test("Должен выбросить ошибку если не указана кличка и вид", async () => {
      const badData = { userId: 4 };
      await expect(PetService.createPet(badData)).rejects.toThrow(
        "Кличка и вид питомца обязательны",
      );
    });
  });

  describe("updatePet", () => {
    test("Должен обновить питомца пользователя по userId и petId", async () => {
      const mockUserId = 10;
      const mockPetId = 1;

      const mockPetData = {
        name: "Барсик",
        type: "Кот",
        breed: "Сибирский",
        age: 3,
        weight: 5.4,
        commonInfo: "Здоров",
      };

      const mockData = { id: mockPetId, userId: mockUserId, ...mockPetData };

      const mockPetInstance = {
        update: jest.fn().mockResolvedValue(true),
      };

      PetModel.findOne.mockResolvedValue(mockPetInstance);
      const result = await PetService.updatePet(mockData);

      expect(PetModel.findOne).toHaveBeenCalledTimes(1);
      expect(PetModel.findOne).toHaveBeenCalledWith({
        where: { id: mockPetId, userId: mockUserId },
      });

      expect(mockPetInstance.update).toHaveBeenCalledWith({
        name: "Барсик",
        type: "Кот",
        breed: "Сибирский",
        age: 3,
        weight: 5.4,
        commonInfo: "Здоров",
      });

      expect(result).toBe(mockPetInstance);
    });

    test("Должен выбросить ошибку если не указан ID пользователя", async () => {
      const badData = { name: "Барсик", type: "Кот", petId: 4 };
      await expect(PetService.updatePet(badData)).rejects.toThrow(
        "Не указан ID пользователя",
      );
    });

    test("Должен выбросить ошибку если не указан ID питомца", async () => {
      const badData = { userId: 4, name: "Барсик" };
      await expect(PetService.updatePet(badData)).rejects.toThrow(
        "Не указан ID питомца",
      );
    });

    test("Должен выбросить ошибку если не указаны кличка или вид питомца", async () => {
      const badData = { userId: 4, id: 3, breed: "Хаски" };
      await expect(PetService.updatePet(badData)).rejects.toThrow(
        "Кличка и вид питомца обязательны",
      );
    });

    test("Должен выбросить ошибку если питомец с таким id не найден или не принадлжеит пользователю", async () => {
      const data = { userId: 4, id: 3, name: "Барсик", type: "Кот" };

      PetModel.findOne = jest.fn().mockResolvedValue(null);

      await expect(PetService.updatePet(data)).rejects.toThrow(
        `Питомец с ID ${data.id} не найден или не принадлежит пользователю`,
      );

      expect(PetModel.findOne).toHaveBeenCalledTimes(1);
      expect(PetModel.findOne).toHaveBeenCalledWith({
        where: { id: data.id, userId: data.userId },
      });
    });
  });

  describe("getAllPetsByUserId", () => {
    test("Должен вернуть питомцев по id пользователя", async () => {
      const mockUserId = 5;
      const mockPetData = [
        { id: 1, name: "Барсик", userId: 5 },
        { id: 2, name: "Мурка", userId: 5 },
      ];

      PetModel.findAll.mockResolvedValue(mockPetData);

      const result = await PetService.getAllPetsByUserId(mockUserId);

      expect(PetModel.findAll).toHaveBeenCalledTimes(1);
      expect(PetModel.findAll).toHaveBeenCalledWith({
        where: { userId: mockUserId },
        order: [["createdAt", "DESC"]],
      });

      expect(result).toEqual(mockPetData);
    });

    test("Должен выбросить ошибку если userId не передан", async () => {
      await expect(PetService.getAllPetsByUserId()).rejects.toThrow(
        "ID пользователя обязателен",
      );

      expect(PetModel.findAll).not.toHaveBeenCalled();
    });
  });

  describe("deletePet", () => {
    test("Должен удалить питомца", async () => {
      const mockData = { id: 4, userId: 2 };
      const mockPetInstance = {
        id: mockData.id,
        userId: mockData.userId,
        destroy: jest.fn().mockResolvedValue(),
      };

      PetModel.findOne = jest.fn().mockResolvedValue(mockPetInstance);

      const result = await PetService.deletePet(mockData.id, mockData.userId);

      expect(PetModel.findOne).toHaveBeenCalledTimes(1);
      expect(PetModel.findOne).toHaveBeenCalledWith({
        where: { id: mockData.id, userId: mockData.userId },
      });

      expect(mockPetInstance.destroy).toHaveBeenCalledTimes(1);
      expect(result).toEqual({ message: "Питомец успешно удален" });
    });

    test("Должен выбросить ошибку если не указаны id питомца или пользователя", async () => {
      const badData = { name: "Барсик", type: "Кот" };

      await expect(PetService.deletePet(badData)).rejects.toThrow(
        "Необходимы ID питомца и пользователя",
      );
    });

    test("Должен выбросить ошибку если питомец с таким id не найден или не принадлжеит пользователю", async () => {
      const badData = { id: 4, userId: 2 };

      PetModel.findOne = jest.fn().mockResolvedValue(null);

      await expect(
        PetService.deletePet(badData.id, badData.userId),
      ).rejects.toThrow(
        `Питомец с ID ${badData.id} не найден или не принадлежит пользователю`,
      );

      expect(PetModel.findOne).toHaveBeenCalledTimes(1);
      expect(PetModel.findOne).toHaveBeenCalledWith({
        where: { id: badData.id, userId: badData.userId },
      });
    });
  });
});
