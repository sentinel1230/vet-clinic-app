const PetModel = require("../models/pet/pet-model");
const ApiError = require("../exceptions/api-error");

class PetService {
  async createPet(petData) {
    const { name, type, breed, age, weight, commonInfo, userId } = petData;

    if (!userId) throw ApiError.BadRequest("Не указан ID пользователя");
    if (!name || !type)
      throw ApiError.BadRequest("Кличка и вид питомца обязательны");

    const pet = await PetModel.create({
      name,
      age,
      breed,
      type,
      weight,
      commonInfo,
      userId,
    });
    return pet;
  }

  async updatePet(petData) {
    const { id, name, type, breed, age, weight, commonInfo, userId } = petData;

    if (!userId) throw ApiError.BadRequest("Не указан ID пользователя");
    if (!id) throw ApiError.BadRequest("Не указан ID питомца");
    if (!name || !type)
      throw ApiError.BadRequest("Кличка и вид питомца обязательны");

    const pet = await PetModel.findOne({ where: { id, userId } });
    if (!pet)
      throw ApiError.BadRequest(
        `Питомец с ID ${id} не найден или не принадлежит пользователю`,
      );

    await pet.update({ name, age, breed, type, weight, commonInfo });
    return pet;
  }

  async getAllPetsByUserId(userId) {
    if (!userId) throw ApiError.BadRequest("ID пользователя обязателен");

    const pets = await PetModel.findAll({
      where: { userId },
      order: [["createdAt", "DESC"]],
    });

    return pets;
  }

  async deletePet(petId, userId) {
    if (!petId || !userId) {
      throw ApiError.BadRequest("Необходимы ID питомца и пользователя");
    }

    const pet = await PetModel.findOne({ where: { id: petId, userId } });
    if (!pet)
      throw ApiError.BadRequest(
        `Питомец с ID ${petId} не найден или не принадлежит пользователю`,
      );

    await pet.destroy();
    return { message: "Питомец успешно удален" };
  }
}

module.exports = new PetService();
