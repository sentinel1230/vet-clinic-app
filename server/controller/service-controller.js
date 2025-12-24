const serviceService = require("../service/service-service");

class ServiceController {
  async getAllTypeServices(req, res, next) {
    try {
      const services = await serviceService.getAllTypeServices();
      return res.json(services);
    } catch (e) {
      next(e);
    }
  }

  async getServicesByTypeId(req, res, next) {
    try {
      const typeId = req.params.id;
      const data = await serviceService.getServicesByTypeId(typeId);
      return res.json(data);
    } catch (e) {
      next(e);
    }
  }
}

module.exports = new ServiceController();
