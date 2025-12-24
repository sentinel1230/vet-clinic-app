const ClinicModel = require("../models/clinic/clinic");
const ApiError = require("../exceptions/api-error");

class ClinicService {
  async createOrUpdateClinic(data) {
    const { id, name, location, info, phone, workingHours, image } = data;
    let clinic;

    if (id) {
      clinic = await ClinicModel.findByPk(id);
      if (!clinic) {
        throw ApiError.BadRequest("Клиника не найдена");
      }
      await clinic.update({ name, location, info, phone, workingHours, image });
    } else {
      clinic = await ClinicModel.create({
        name,
        location,
        info,
        phone,
        workingHours,
        image,
      });
    }

    return clinic;
  }

  async deleteClinic(id) {
    const clinic = await ClinicModel.findByPk(id);
    if (!clinic) {
      throw ApiError.BadRequest("Клиника не найдена");
    }
    await clinic.destroy();
    return { message: "Клиника успешно удалена" };
  }

  async getAllClinics() {
    return await ClinicModel.findAll();
  }
}

module.exports = new ClinicService();
