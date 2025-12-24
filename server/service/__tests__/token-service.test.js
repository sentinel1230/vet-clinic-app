jest.mock("jsonwebtoken", () => ({
  sign: jest.fn(),
  verify: jest.fn(),
}));

jest.mock("../../models/user/token-model");

const jwt = require("jsonwebtoken");
const TokenModel = require("../../models/user/token-model");
const tokenService = require("../token-service");

describe("TokenService", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("generateTokens", () => {
    test("Должен создать токен", () => {
      process.env.JWT_ACCESS_SECRET = "access-secret";
      process.env.JWT_REFRESH_SECRET = "refresh-secret";

      const mockPayloadData = {
        email: "test@gmail.com",
        id: 1,
        isActivated: true,
        role: "ROLE_USER",
        profileImage: "link",
      };

      jwt.sign
        .mockReturnValueOnce("mockAccessToken")
        .mockReturnValueOnce("mockRefreshToken");

      const tokens = tokenService.generateTokens(mockPayloadData);

      expect(jwt.sign).toHaveBeenCalledTimes(2);
      expect(jwt.sign).toHaveBeenNthCalledWith(
        1,
        mockPayloadData,
        "access-secret",
        { expiresIn: "30m" },
      );

      expect(jwt.sign).toHaveBeenNthCalledWith(
        2,
        mockPayloadData,
        "refresh-secret",
        { expiresIn: "30d" },
      );

      expect(tokens).toEqual({
        accessToken: "mockAccessToken",
        refreshToken: "mockRefreshToken",
      });
    });
  });

  describe("saveToken", () => {
    test("Должен обновить токен", async () => {
      const mockUserId = 5;
      const mockRefreshToken = "mockRefreshToken";

      const savedToken = {
        id: 1,
        refreshToken: mockRefreshToken,
        userId: mockUserId,
      };

      const existingToken = {
        id: 1,
        refreshToken: "mockOldRefreshToken",
        userId: mockUserId,
        save: jest.fn().mockResolvedValue(savedToken),
      };

      TokenModel.findOne.mockResolvedValue(existingToken);

      const result = await tokenService.saveToken(mockUserId, mockRefreshToken);

      expect(TokenModel.findOne).toHaveBeenCalledTimes(1);
      expect(TokenModel.findOne).toHaveBeenCalledWith({
        where: { userId: mockUserId },
      });

      expect(existingToken.refreshToken).toBe(mockRefreshToken);
      expect(existingToken.save).toHaveBeenCalledTimes(1);

      expect(TokenModel.create).not.toHaveBeenCalled();
      expect(result).toEqual(savedToken);
    });

    test("Должен создать токен", async () => {
      const mockUserId = 5;
      const mockRefreshToken = "mockRefreshToken";

      const createdToken = {
        id: 1,
        refreshToken: mockRefreshToken,
        userId: mockUserId,
      };

      TokenModel.findOne.mockResolvedValue(null);
      TokenModel.create.mockResolvedValue(createdToken);

      const result = await tokenService.saveToken(mockUserId, mockRefreshToken);

      expect(TokenModel.findOne).toHaveBeenCalledTimes(1);
      expect(TokenModel.findOne).toHaveBeenCalledWith({
        where: { userId: mockUserId },
      });

      expect(TokenModel.create).toHaveBeenCalledTimes(1);
      expect(TokenModel.create).toHaveBeenCalledWith({
        userId: mockUserId,
        refreshToken: mockRefreshToken,
      });

      expect(result).toEqual(createdToken);
    });

    test("Должен выбросить ошибку", async () => {
      const mockUserId = 5;
      const mockRefreshToken = "mockRefreshToken";

      const dbError = new Error("DB error");

      TokenModel.findOne.mockRejectedValue(dbError);

      await expect(
        tokenService.saveToken(mockUserId, mockRefreshToken),
      ).rejects.toThrow("DB error");

      expect(TokenModel.findOne).toHaveBeenCalledTimes(1);
      expect(TokenModel.findOne).toHaveBeenCalledWith({
        where: { userId: mockUserId },
      });
    });
  });

  describe("removeToken", () => {
    test("Должен удалить токен", async () => {
      const mockRefreshToken = "mockRefreshToken";

      TokenModel.destroy.mockResolvedValue(1);

      const result = await tokenService.removeToken(mockRefreshToken);

      expect(TokenModel.destroy).toHaveBeenCalledTimes(1);
      expect(TokenModel.destroy).toHaveBeenCalledWith({
        where: { refreshToken: mockRefreshToken },
      });

      expect(result).toBe(1);
    });
  });

  describe("validateAccessToken", () => {
    test("Должен провалидировать access - токен", async () => {
      process.env.JWT_ACCESS_SECRET = "access-secret";

      const mockAccessToken = "mockAccessToken";
      const mockPayload = {
        id: 1,
        email: "test@gmail.com",
        role: "ROLE_USER",
      };

      jwt.verify.mockReturnValueOnce(mockPayload);

      const result = await tokenService.validateAccessToken(mockAccessToken);

      expect(jwt.verify).toHaveBeenCalledTimes(1);
      expect(jwt.verify).toHaveBeenCalledWith(
        mockAccessToken,
        process.env.JWT_ACCESS_SECRET,
      );

      expect(result).toEqual(mockPayload);
    });

    test("Должен вернуть null, если access - токен невалиден", async () => {
      process.env.JWT_ACCESS_SECRET = "access-secret";

      jwt.verify.mockImplementation(() => {
        throw new Error("Invalid token");
      });

      const result = await tokenService.validateAccessToken("badToken");

      expect(jwt.verify).toHaveBeenCalledTimes(1);
      expect(result).toBeNull();
    });
  });

  describe("validateAccessToken", () => {
    test("Должен провалидировать refresh - токен", async () => {
      process.env.JWT_REFRESH_SECRET = "access-secret";

      const mockRefreshToken = "mockRefreshToken";
      const mockPayload = {
        id: 1,
        email: "test@gmail.com",
        role: "ROLE_USER",
      };

      jwt.verify.mockReturnValueOnce(mockPayload);

      const result = await tokenService.validateRefreshToken(mockRefreshToken);

      expect(jwt.verify).toHaveBeenCalledTimes(1);
      expect(jwt.verify).toHaveBeenCalledWith(
        mockRefreshToken,
        process.env.JWT_REFRESH_SECRET,
      );

      expect(result).toEqual(mockPayload);
    });

    test("Должен вернуть null, если refresh - токен невалиден", async () => {
      process.env.JWT_REFRESH_SECRET = "refresh-secret";

      jwt.verify.mockImplementation(() => {
        throw new Error("Invalid token");
      });

      const result = await tokenService.validateRefreshToken("badToken");

      expect(jwt.verify).toHaveBeenCalledTimes(1);
      expect(result).toBeNull();
    });
  });

  describe("findToken", () => {
    test("Должен вернуть данные, по refresh - токену", async () => {
      const mockRefreshToken = "mockRefreshToken";

      const mockData = {
        id: 1,
        refreshToken: mockRefreshToken,
        userId: 5,
      };

      TokenModel.findOne.mockResolvedValue(mockData);

      const result = await tokenService.findToken(mockRefreshToken);

      expect(TokenModel.findOne).toHaveBeenCalledTimes(1);
      expect(TokenModel.findOne).toHaveBeenCalledWith({
        where: { refreshToken: mockRefreshToken },
      });

      expect(result).toEqual(mockData);
    });
  });
});
