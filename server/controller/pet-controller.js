const petService = require("../service/pet-service");

class PetController {
  async createPet(req, res, next) {
    try {
      const userId = req.user.id;
      const petData = { ...req.body, userId };
      const pet = await petService.createPet(petData);
      return res.status(201).json(pet);
    } catch (e) {
      next(e);
    }
  }

  async updatePet(req, res, next) {
    try {
      const userId = req.user.id;
      const petId = req.params.id;
      const petData = { ...req.body, userId, id: petId };
      const pet = await petService.updatePet(petData);
      return res.json(pet);
    } catch (e) {
      next(e);
    }
  }

  async getAllPetsByUserId(req, res, next) {
    try {
      const userId = req.user.id;
      const pets = await petService.getAllPetsByUserId(userId);
      return res.json(pets);
    } catch (e) {
      next(e);
    }
  }

  async delete(req, res, next) {
    try {
      const userId = req.user.id;
      const petId = req.params.id;
      const result = await petService.deletePet(petId, userId);
      return res.json(result);
    } catch (e) {
      next(e);
    }
  }
}

module.exports = new PetController();
