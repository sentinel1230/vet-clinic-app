const UserModel = require("../models/user/user-model");
const ClinicModel = require("../models/clinic/clinic");
const UserClinicModel = require("../models/clinic/user-clinic");
const ApiError = require("../exceptions/api-error");
const UserDto = require("../dtos/user-dto");

class AdminService {
  async getAllUsers() {
    const users = await UserModel.findAll({
      include: [
        {
          model: ClinicModel,
          as: "clinics",
          attributes: ["id", "name"],
          through: { attributes: [] },
        },
      ],
    });
    const userDtos = users.map((user) => new UserDto(user));
    return userDtos;
  }

  async updateUserRole(id, role) {
    const user = await UserModel.findByPk(id);
    if (!user) {
      throw ApiError.BadRequest("Пользователь не найден");
    }

    if (user.role === role) {
      throw ApiError.BadRequest(`Пользователь уже имеет роль ${role}`);
    }

    user.role = role;
    await user.save();

    return { message: `Роль пользователя обновлена на ${role}` };
  }

  async deleteUser(id) {
    const user = await UserModel.findByPk(id);
    if (!user) {
      throw ApiError.BadRequest("Пользователь не найден");
    }
    await user.destroy();
    return { message: "Пользователь успешно удален" };
  }

  async assignUserToClinic(userId, clinicId) {
    const user = await UserModel.findByPk(userId);
    if (!user) {
      throw ApiError.BadRequest("Пользователь не найден");
    }

    const clinic = await ClinicModel.findByPk(clinicId);
    if (!clinic) {
      throw ApiError.BadRequest("Клиника не найдена");
    }

    await UserClinicModel.destroy({ where: { userId } });

    if (clinicId) {
      await UserClinicModel.create({ userId, clinicId });
    }

    return { message: "Пользователь успешно прикреплён к клинике" };
  }
}

module.exports = new AdminService();
