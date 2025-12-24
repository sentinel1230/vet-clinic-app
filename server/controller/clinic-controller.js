const ClinicService = require("../service/clinic-service");

class ClinicController {
  async createOrUpdateClinic(req, res, next) {
    try {
      const id = req.params.id;
      const clinicData = { ...req.body, id };
      const clinic = await ClinicService.createOrUpdateClinic(clinicData);

      return res.json(clinic);
    } catch (error) {
      next(error);
    }
  }

  async getAllClinics(req, res, next) {
    try {
      const clinics = await ClinicService.getAllClinics();

      return res.json(clinics);
    } catch (error) {
      next(error);
    }
  }

  async deleteClinic(req, res, next) {
    try {
      const { id } = req.params;
      const result = await ClinicService.deleteClinic(id);

      return res.json(result);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new ClinicController();
