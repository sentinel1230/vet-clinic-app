jest.mock("bcrypt", () => ({
  hash: jest.fn(),
  compare: jest.fn(),
}));
jest.mock("uuid", () => ({
  v4: jest.fn(),
}));
jest.mock("../../service/mail-service", () => ({
  sendActivationMail: jest.fn(),
}));

jest.mock("../../service/token-service");
jest.mock("../../models/user/user-model");

const UserModel = require("../../models/user/user-model");

const tokenService = require("../../service/token-service");
const userService = require("../../service/user-service");
const mailService = require("../../service/mail-service");

const bcrypt = require("bcrypt");
const uuid = require("uuid");

describe("UserService", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("saveData", () => {
    test("Должен сохранить пользователя", async () => {
      const mockUserData = {
        email: "test@gmail.com",
        id: 1,
        isActivated: true,
        role: "ROLE_USER",
        profileImage: "link",
      };

      const mockTokens = {
        accessToken: "accessToken",
        refreshToken: "refreshToken",
      };

      tokenService.generateTokens.mockReturnValue(mockTokens);
      tokenService.saveToken.mockResolvedValue(undefined);

      const saveDataResult = await userService.saveData(mockUserData);

      expect(tokenService.generateTokens).toHaveBeenCalledTimes(1);
      expect(tokenService.saveToken).toHaveBeenCalledTimes(1);
      expect(tokenService.saveToken).toHaveBeenCalledWith(
        mockUserData.id,
        mockTokens.refreshToken,
      );

      expect(saveDataResult).toEqual({
        ...mockTokens,
        user: expect.objectContaining({
          email: "test@gmail.com",
          id: 1,
        }),
      });
    });
  });

  describe("registration", () => {
    test("Должен добавить пользователя в базу данных", async () => {
      const mockEmail = "test@gmail.com";
      const mockPassword = "test12345";

      const mockHashPassword = "hash-password";
      const mockActivationLink = "587bn509vkrbl569";

      const mockUserData = {
        id: 1,
        email: mockEmail,
        isActivated: false,
        role: "ROLE_USER",
      };

      bcrypt.hash.mockReturnValueOnce(mockHashPassword);
      uuid.v4.mockReturnValueOnce(mockActivationLink);

      UserModel.create.mockResolvedValue(mockUserData);
      mailService.sendActivationMail.mockResolvedValue(undefined);

      const registrationResult = await userService.registration(
        mockEmail,
        mockPassword,
      );

      expect(bcrypt.hash).toHaveBeenCalledTimes(1);
      expect(bcrypt.hash).toHaveBeenCalledWith(mockPassword, 3);

      expect(uuid.v4).toHaveBeenCalledTimes(1);

      expect(UserModel.create).toHaveBeenCalledTimes(1);
      expect(UserModel.create).toHaveBeenCalledWith({
        email: mockEmail,
        password: mockHashPassword,
        activationLink: mockActivationLink,
      });

      expect(mailService.sendActivationMail).toHaveBeenCalledTimes(1);
      expect(mailService.sendActivationMail).toHaveBeenCalledWith(
        mockEmail,
        expect.stringContaining(mockActivationLink),
      );

      expect(registrationResult).toEqual({
        id: 1,
        email: mockEmail,
        isActivated: false,
        role: "ROLE_USER",
      });
    });
  });

  describe("login", () => {
    test("Должен выбросить ошибку, если неверная почта", async () => {
      const badEmail = "badEmail@gmail.com";

      UserModel.findOne.mockResolvedValue(null);

      await expect(userService.login(badEmail, 1)).rejects.toThrow(
        `Неверная почта или пароль`,
      );

      expect(UserModel.findOne).toHaveBeenCalledTimes(1);
      expect(UserModel.findOne).toHaveBeenCalledWith({
        where: {
          email: badEmail,
        },
      });
    });

    test("Должен выбросить ошибку, если неверный пароль", async () => {
      const mockEmail = "mockEmail@gmail.com";
      const mockPassword = "12345 ";

      const wrongPassword = "54321";

      const mockUserData = {
        id: 1,
        email: mockEmail,
        password: mockPassword,
        isActivated: false,
        role: "ROLE_USER",
      };

      UserModel.findOne.mockResolvedValue(mockUserData);
      bcrypt.compare.mockReturnValueOnce(false);

      await expect(userService.login(mockEmail, wrongPassword)).rejects.toThrow(
        `Неверная почта или пароль`,
      );

      expect(UserModel.findOne).toHaveBeenCalledTimes(1);
      expect(UserModel.findOne).toHaveBeenCalledWith({
        where: {
          email: mockEmail,
        },
      });

      expect(bcrypt.compare).toHaveBeenCalledTimes(1);
      expect(bcrypt.compare).toHaveBeenCalledWith(
        wrongPassword,
        mockUserData.password.trim(),
      );
    });

    test("Должен выбросить ошибку, если аккаунт пользователя не подтвежден", async () => {
      const mockEmail = "mockEmail@gmail.com";
      const inputPassword = "12345";
      const mockPassword = "12345 ";

      const mockUserData = {
        id: 1,
        email: mockEmail,
        password: mockPassword,
        isActivated: false,
        role: "ROLE_USER",
      };

      UserModel.findOne.mockResolvedValue(mockUserData);
      bcrypt.compare.mockReturnValueOnce(true);

      await expect(userService.login(mockEmail, inputPassword)).rejects.toThrow(
        "Аккаунт не активирован. Проверьте почту для активации.",
      );

      expect(UserModel.findOne).toHaveBeenCalledTimes(1);
      expect(UserModel.findOne).toHaveBeenCalledWith({
        where: {
          email: mockEmail,
        },
      });

      expect(bcrypt.compare).toHaveBeenCalledTimes(1);
      expect(bcrypt.compare).toHaveBeenCalledWith(
        inputPassword,
        mockUserData.password.trim(),
      );
    });

    test("Должен залогинить пользователя", async () => {
      const mockEmail = "mockEmail@gmail.com";
      const inputPassword = "12345";
      const mockPassword = "12345 ";

      const mockUserData = {
        id: 1,
        email: mockEmail,
        password: mockPassword,
        isActivated: true,
        role: "ROLE_USER",
      };

      const mockSaveDataResult = {
        accessToken: "accessToken",
        refreshToken: "refreshToken",
        user: {
          id: 1,
          email: mockEmail,
          role: "ROLE_USER",
        },
      };

      UserModel.findOne.mockResolvedValue(mockUserData);
      bcrypt.compare.mockReturnValueOnce(true);
      jest.spyOn(userService, "saveData").mockResolvedValue(mockSaveDataResult);

      const result = await userService.login(mockEmail, inputPassword);

      expect(UserModel.findOne).toHaveBeenCalledTimes(1);
      expect(UserModel.findOne).toHaveBeenCalledWith({
        where: {
          email: mockEmail,
        },
      });

      expect(bcrypt.compare).toHaveBeenCalledTimes(1);
      expect(bcrypt.compare).toHaveBeenCalledWith(
        inputPassword,
        mockUserData.password.trim(),
      );

      expect(result).toEqual(mockSaveDataResult);
    });
  });

  describe("activate", () => {
    test("Должен выбросить ошибку, если пользователь не найден", async () => {
      const mockAcivationLink = "kvgn3e8y554";

      UserModel.findOne.mockResolvedValue(null);

      await expect(userService.activate(mockAcivationLink)).rejects.toThrow(
        `Неккоректная ссылка активации: ${mockAcivationLink}`,
      );

      expect(UserModel.findOne).toHaveBeenCalledTimes(1);
      expect(UserModel.findOne).toHaveBeenCalledWith({
        where: {
          activationLink: mockAcivationLink,
        },
      });
    });

    test("Должен активировать аккаунт пользователя", async () => {
      const mockAcivationLink = "kvgn3e8y554";

      const mockUserData = {
        id: 1,
        email: "mockEmail@gmail.com",
        isActivated: false,
        role: "ROLE_USER",
        save: jest.fn().mockResolvedValue(),
      };

      UserModel.findOne.mockResolvedValue(mockUserData);

      await userService.activate(mockAcivationLink);

      expect(UserModel.findOne).toHaveBeenCalledTimes(1);
      expect(UserModel.findOne).toHaveBeenCalledWith({
        where: {
          activationLink: mockAcivationLink,
        },
      });

      expect(mockUserData.isActivated).toEqual(true);
      expect(mockUserData.save).toHaveBeenCalledTimes(1);
    });
  });

  describe("logout", () => {
    test("Должен удалить refreshToken из базы", async () => {
      const mockRefreshToken = "mockRefreshToken";

      tokenService.removeToken.mockResolvedValue(mockRefreshToken);

      const result = await userService.logout(mockRefreshToken);

      expect(tokenService.removeToken).toHaveBeenCalledTimes(1);
      expect(tokenService.removeToken).toHaveBeenCalledWith(mockRefreshToken);

      expect(result).toEqual(mockRefreshToken);
    });
  });

  describe("refresh", () => {
    test("Должен выбросить ошибку, если refreshToken не валиден или отсутствует", async () => {
      await expect(userService.refresh(null)).rejects.toThrow(
        "Пользователь не авторизован",
      );
    });

    test("Должен выбросить ошибку, если отсутствуют данные", async () => {
      const mockRefreshToken = "mockRefreshToken";

      tokenService.validateRefreshToken.mockReturnValue(null);
      tokenService.findToken.mockResolvedValue({ id: 1 });

      await expect(userService.refresh(mockRefreshToken)).rejects.toThrow(
        "Пользователь не авторизован",
      );

      expect(tokenService.validateRefreshToken).toHaveBeenCalledWith(
        mockRefreshToken,
      );
      expect(tokenService.findToken).toHaveBeenCalledWith(mockRefreshToken);
    });

    test("Должен выбросить ошибку, если токен не валиден", async () => {
      const mockRefreshToken = "mockRefreshToken";

      tokenService.validateRefreshToken.mockReturnValue({ id: 1 });
      tokenService.findToken.mockResolvedValue(null);

      await expect(userService.refresh(mockRefreshToken)).rejects.toThrow(
        "Пользователь не авторизован",
      );

      expect(tokenService.validateRefreshToken).toHaveBeenCalledWith(
        mockRefreshToken,
      );
      expect(tokenService.findToken).toHaveBeenCalledWith(mockRefreshToken);
    });

    test("Должен выбросить ошибку, если пользователь не найден", async () => {
      const mockRefreshToken = "mockRefreshToken";

      tokenService.validateRefreshToken.mockReturnValue({ id: 1 });
      tokenService.findToken.mockResolvedValue({ id: 1 });

      UserModel.findOne.mockResolvedValue(null);

      await expect(userService.refresh(mockRefreshToken)).rejects.toThrow(
        "Пользователь не найден",
      );

      expect(tokenService.validateRefreshToken).toHaveBeenCalledWith(
        mockRefreshToken,
      );
      expect(tokenService.findToken).toHaveBeenCalledWith(mockRefreshToken);

      expect(UserModel.findOne).toHaveBeenCalledWith({
        where: {
          id: 1,
        },
      });
    });

    test("Должен обновить токены", async () => {
      const mockRefreshToken = "mockRefreshToken";
      const mockAccessToken = "mockAccessToken";

      const mockUserData = {
        id: 1,
        email: "mockEmail@gmail.com",
        isActivated: false,
        profileImage: "image-link",
        role: "ROLE_USER",
      };

      tokenService.validateRefreshToken.mockReturnValue({
        id: mockUserData.id,
      });
      tokenService.findToken.mockResolvedValue({ id: mockUserData.id });
      tokenService.generateTokens.mockReturnValue({
        refreshToken: mockRefreshToken,
        accessToken: mockAccessToken,
      });

      UserModel.findOne.mockResolvedValue(mockUserData);

      const result = await userService.refresh(mockRefreshToken);

      expect(tokenService.validateRefreshToken).toHaveBeenCalledWith(
        mockRefreshToken,
      );
      expect(tokenService.findToken).toHaveBeenCalledWith(mockRefreshToken);

      expect(tokenService.generateTokens).toHaveBeenCalledTimes(1);
      expect(tokenService.generateTokens).toHaveBeenCalledWith(
        expect.objectContaining({
          id: mockUserData.id,
          email: mockUserData.email,
        }),
      );

      expect(tokenService.saveToken).toHaveBeenCalledTimes(1);
      expect(tokenService.saveToken).toHaveBeenCalledWith(
        mockUserData.id,
        mockRefreshToken,
      );

      expect(UserModel.findOne).toHaveBeenCalledWith({
        where: {
          id: mockUserData.id,
        },
      });

      expect(result).toEqual({
        accessToken: mockAccessToken,
        refreshToken: mockRefreshToken,
        user: expect.objectContaining({
          id: mockUserData.id,
          email: mockUserData.email,
        }),
      });
    });
  });

  describe("setProfileImage", () => {
    test("Должен выбросить ошибку, если пользователь не найден", async () => {
      UserModel.findOne.mockResolvedValue(null);

      await expect(userService.setProfileImage(1, "path")).rejects.toThrow(
        "Пользователь не найден",
      );

      expect(UserModel.findOne).toHaveBeenCalledTimes(1);
      expect(UserModel.findOne).toHaveBeenCalledWith({ where: { id: 1 } });
    });

    test("Должен обновить фото пользователя", async () => {
      const mockNewPath = "newPath";

      const mockUserData = {
        id: 1,
        email: "mockEmail@gmail.com",
        isActivated: false,
        profileImage: "oldPath",
        role: "ROLE_USER",
        save: jest.fn().mockResolvedValue(),
      };

      UserModel.findOne.mockResolvedValue(mockUserData);

      await userService.setProfileImage(mockUserData.id, mockNewPath);

      expect(UserModel.findOne).toHaveBeenCalledTimes(1);
      expect(UserModel.findOne).toHaveBeenCalledWith({
        where: { id: mockUserData.id },
      });

      expect(mockUserData.profileImage).toEqual(mockNewPath);
      expect(mockUserData.save).toHaveBeenCalledTimes(1);
    });
  });
});
