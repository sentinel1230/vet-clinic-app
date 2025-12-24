const ServicesType = require("../models/service/servicesTypes-model");
const VetServicesType = require("../models/vet/vet-servicesTypes-model");
const User = require("../models/user/user-model");
const ApiError = require("../exceptions/api-error");

class VetService {
  async setVet(vetId, servicesTypeId, workExperience, resume) {
    let result;
    const user = await User.findOne({
      where: {
        id: vetId,
        role: process.env.ROLE_VET,
      },
    });

    if (!user) {
      throw ApiError.BadRequest(`Ветеринар с id ${vetId} не найден`);
    }

    const serviceType = await ServicesType.findByPk(servicesTypeId);
    if (!serviceType) {
      throw ApiError.BadRequest(`Услуга с id ${servicesTypeId} не найдена`);
    }

    const vetService = await VetServicesType.findOne({
      where: {
        vetId,
        servicesTypeId,
      },
    });

    if (vetService) {
      await VetServicesType.update(
        { workExperience, resume },
        { where: { vetId, servicesTypeId } },
      );
      result = await VetServicesType.findOne({
        where: {
          vetId,
          servicesTypeId,
        },
      });
    } else {
      result = await VetServicesType.create({
        vetId,
        servicesTypeId,
        workExperience,
        resume,
      });
    }

    return {
      vetId: result.vetId,
      servicesTypeId: result.servicesTypeId,
      workExperience: result.workExperience,
      resume: result.resume,
    };
  }

  async getAllServicesTypesByVetId(vetId) {
    const vetServices = await VetServicesType.findAll({
      where: { vetId },
      include: [
        {
          model: ServicesType,
          as: "servicesType",
          attributes: ["servicesTypeName", "servicesTypeDescription"],
        },
      ],
    });

    if (!vetServices || vetServices.length === 0) {
      throw ApiError.BadRequest(
        `Услуги для ветеринара с id ${vetId} не найдены`,
      );
    }

    return vetServices.map((vetService) => ({
      servicesTypeId: vetService.servicesTypeId,
      servicesTypeName: vetService.servicesType.servicesTypeName,
      servicesTypeDescription: vetService.servicesType.servicesTypeDescription,
      workExperience: vetService.workExperience,
      resume: vetService.resume,
    }));
  }

  async getVetsByServiceTypeId(servicesTypeId) {
    const vetServices = await VetServicesType.findAll({
      where: { servicesTypeId },
      include: [
        {
          model: User,
          as: "vet",
          attributes: ["id", "email", "profileImage", "role"],
        },
      ],
    });

    return vetServices.map((v) => ({
      vetId: v.vet.id,
      email: v.vet.email,
      profileImage: v.vet.profileImage,
      servicesTypeId: v.servicesTypeId,
      workExperience: v.workExperience,
      resume: v.resume,
    }));
  }
}

module.exports = new VetService();
