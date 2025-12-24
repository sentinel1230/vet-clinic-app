const UserModel = require("../models/user/user-model");
const bcrypt = require("bcrypt");
const uuid = require("uuid");
const mailService = require("./mail-service");
const tokenService = require("../service/token-service");
const UserDto = require("../dtos/user-dto");
const ApiError = require("../exceptions/api-error");

class UserService {
  async saveData(user) {
    const userDto = new UserDto(user);
    const tokens = tokenService.generateTokens({ ...userDto });
    await tokenService.saveToken(userDto.id, tokens.refreshToken);

    return { ...tokens, user: userDto };
  }

  async registration(email, password) {
    const hashPassword = await bcrypt.hash(password, 3);
    const activationLink = uuid.v4();

    const user = await UserModel.create({
      email,
      password: hashPassword,
      activationLink,
    });
    await mailService.sendActivationMail(
      email,
      `${process.env.API_URL}/api/user/activate/${activationLink}`,
    );

    return {
      id: user.id,
      email: user.email,
      isActivated: user.isActivated,
      role: user.role,
    };
  }

  async login(email, password) {
    const user = await UserModel.findOne({ where: { email } });
    if (!user) {
      throw ApiError.BadRequest(`Неверная почта или пароль`);
    }

    const isPassword = await bcrypt.compare(password, user.password.trim());
    if (!isPassword) {
      throw ApiError.BadRequest(`Неверная почта или пароль`);
    }

    if (!user.isActivated) {
      throw ApiError.BadRequest(
        "Аккаунт не активирован. Проверьте почту для активации.",
      );
    }

    return this.saveData(user);
  }

  async activate(activationLink) {
    const user = await UserModel.findOne({ where: { activationLink } });
    if (!user) {
      throw ApiError.BadRequest(
        `Неккоректная ссылка активации: ${activationLink}`,
      );
    }

    user.isActivated = true;
    await user.save();
  }

  async logout(refreshToken) {
    const token = await tokenService.removeToken(refreshToken);
    return token;
  }

  async refresh(refreshToken) {
    if (!refreshToken) {
      throw ApiError.UnAuthorizedError("Пользователь не авторизован");
    }

    const userData = tokenService.validateRefreshToken(refreshToken);
    const tokenFromDb = await tokenService.findToken(refreshToken);

    if (!userData || !tokenFromDb) {
      throw ApiError.UnAuthorizedError("Пользователь не авторизован");
    }

    const user = await UserModel.findOne({ where: { id: userData.id } });
    if (!user) {
      throw ApiError.BadRequest("Пользователь не найден");
    }

    const userDto = new UserDto(user);

    const tokens = tokenService.generateTokens({ ...userDto });
    await tokenService.saveToken(userDto.id, tokens.refreshToken);

    return {
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
      user: userDto,
    };
  }

  async setProfileImage(userId, imagePath) {
    const user = await UserModel.findOne({ where: { id: userId } });

    if (!user) {
      throw ApiError.BadRequest("Пользователь не найден");
    }

    user.profileImage = imagePath;
    await user.save();

    return user;
  }
}

module.exports = new UserService();
