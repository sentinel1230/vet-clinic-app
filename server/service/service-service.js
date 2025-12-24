const ServiceTypeModel = require("../models/service/servicesTypes-model");
const ServiceModel = require("../models/service/services-model");

class ServiceService {
  async getAllTypeServices() {
    const services = await ServiceTypeModel.findAll();
    return services;
  }

  async getServicesByTypeId(typeId) {
    const serviceType = await ServiceTypeModel.findByPk(typeId);
    const services = await ServiceModel.findAll({
      where: { servicesTypeId: typeId },
    });
    return {
      serviceType,
      services,
    };
  }
}

module.exports = new ServiceService();
