const vetService = require("../service/vet-service");

class VetController {
  async setVet(req, res, next) {
    try {
      const vetId = req.user.id;
      const { servicesTypeId, workExperience, resume } = req.body;
      const vet = await vetService.setVet(
        vetId,
        servicesTypeId,
        workExperience,
        resume,
      );
      return res.json(vet);
    } catch (e) {
      next(e);
    }
  }

  async getAllVetResumes(req, res, next) {
    try {
      const vetId = req.user.id;
      const resumes = await vetService.getAllServicesTypesByVetId(vetId);
      return res.json(resumes);
    } catch (e) {
      next(e);
    }
  }

  async getVetsByServiceType(req, res, next) {
    try {
      const { servicesTypeId } = req.params;
      const vets = await vetService.getVetsByServiceTypeId(servicesTypeId);
      return res.json(vets);
    } catch (e) {
      next(e);
    }
  }
}

module.exports = new VetController();
