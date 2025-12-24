const UserModel = require("../../models/user/user-model");
const ClinicModel = require("../../models/clinic/clinic");
const UserClinicModel = require("../../models/clinic/user-clinic");
const AdminService = require("../../service/admin-service");
const UserDto = require("../../dtos/user-dto");

jest.mock("../../models/user/user-model");
jest.mock("../../models/clinic/clinic");
jest.mock("../../models/clinic/user-clinic");

describe("AdminService", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("getAllUsers", () => {
    test("Должно вернуть всех пользователей", async () => {
      const mockData = [
        {
          email: "test@gmail.com",
          id: 1,
          isActivated: true,
          role: "ROLE_USER",
          profileImage: "link",
          clinics: [{ id: 10, name: "Test clinic" }],
        },
      ];

      UserModel.findAll.mockResolvedValue(mockData);

      const result = await AdminService.getAllUsers();

      expect(UserModel.findAll).toHaveBeenCalledWith({
        include: [
          expect.objectContaining({
            as: "clinics",
          }),
        ],
      });

      expect(result).toHaveLength(1);
      expect(result[0]).toBeInstanceOf(UserDto);

      expect(result[0]).toEqual({
        email: "test@gmail.com",
        id: 1,
        isActivated: true,
        role: "ROLE_USER",
        profileImage: "link",
        clinicId: 10,
        clinicName: "Test clinic",
      });
    });
  });

  describe("updateUserRole", () => {
    test("Должен выбросить ошибку если пользователь не найден", async () => {
      UserModel.findByPk.mockResolvedValue(null);

      await expect(
        AdminService.updateUserRole(1, "ROLE_ADMIN"),
      ).rejects.toThrow("Пользователь не найден");

      expect(UserModel.findByPk).toHaveBeenCalledTimes(1);
      expect(UserModel.findByPk).toHaveBeenCalledWith(1);
    });

    test("Должен выбросить ошибку если роль уже такая же", async () => {
      const mockUser = {
        id: 1,
        role: "ROLE_USER",
        save: jest.fn(),
      };

      UserModel.findByPk.mockResolvedValue(mockUser);

      await expect(AdminService.updateUserRole(1, "ROLE_USER")).rejects.toThrow(
        "Пользователь уже имеет роль ROLE_USER",
      );
    });

    test("Должен обновить пользователя", async () => {
      const mockData = {
        id: 1,
        role: "ROLE_USER",
        save: jest.fn().mockResolvedValue(),
      };

      UserModel.findByPk.mockResolvedValue(mockData);
      const result = await AdminService.updateUserRole(
        mockData.id,
        "ROLE_ADMIN",
      );

      expect(UserModel.findByPk).toHaveBeenCalledTimes(1);
      expect(UserModel.findByPk).toHaveBeenLastCalledWith(mockData.id);

      expect(mockData.role).toEqual("ROLE_ADMIN");
      expect(mockData.save).toHaveBeenCalledTimes(1);
      expect(result).toEqual({
        message: `Роль пользователя обновлена на ${mockData.role}`,
      });
    });
  });

  describe("deleteUser", () => {
    test("Должен выбросить ошибку, если пользователь не найден", async () => {
      UserModel.findByPk.mockResolvedValue(null);

      await expect(AdminService.deleteUser(1)).rejects.toThrow(
        "Пользователь не найден",
      );

      expect(UserModel.findByPk).toHaveBeenCalledTimes(1);
      expect(UserModel.findByPk).toHaveBeenCalledWith(1);
    });

    test("Должен удалить пользователя", async () => {
      const mockData = {
        id: 1,
        role: "ROLE_USER",
        destroy: jest.fn(),
      };

      UserModel.findByPk.mockResolvedValue(mockData);

      const result = await AdminService.deleteUser(mockData.id);

      expect(UserModel.findByPk).toHaveBeenCalledTimes(1);
      expect(UserModel.findByPk).toHaveBeenCalledWith(mockData.id);

      expect(mockData.destroy).toHaveBeenCalledTimes(1);
      expect(result).toEqual({ message: "Пользователь успешно удален" });
    });
  });

  describe("assignUserToClinic", () => {
    test("Должен выбросить ошибку, если пользователь не найден", async () => {
      UserModel.findByPk.mockResolvedValue(null);

      await expect(AdminService.assignUserToClinic(1, 10)).rejects.toThrow(
        "Пользователь не найден",
      );

      expect(UserModel.findByPk).toHaveBeenCalledTimes(1);
      expect(UserModel.findByPk).toHaveBeenCalledWith(1);
    });

    test("Должен выбросить ошибку, если клиника не найдена", async () => {
      UserModel.findByPk.mockResolvedValue({ id: 1 });
      ClinicModel.findByPk.mockResolvedValue(null);

      await expect(AdminService.assignUserToClinic(1, 10)).rejects.toThrow(
        "Клиника не найдена",
      );

      expect(ClinicModel.findByPk).toHaveBeenCalledTimes(1);
      expect(ClinicModel.findByPk).toHaveBeenCalledWith(10);
    });

    test("Должен назначить пользователя в клинику", async () => {
      UserModel.findByPk.mockResolvedValue({ id: 1 });
      ClinicModel.findByPk.mockResolvedValue({ id: 10 });

      UserClinicModel.destroy = jest.fn().mockResolvedValue();
      UserClinicModel.create = jest.fn().mockResolvedValue();

      const result = await AdminService.assignUserToClinic(1, 10);

      expect(UserClinicModel.destroy).toHaveBeenCalledTimes(1);
      expect(UserClinicModel.destroy).toHaveBeenCalledWith({
        where: { userId: 1 },
      });

      expect(UserClinicModel.create).toHaveBeenCalledTimes(1);
      expect(UserClinicModel.create).toHaveBeenCalledWith({
        userId: 1,
        clinicId: 10,
      });

      expect(result).toEqual({
        message: "Пользователь успешно прикреплён к клинике",
      });
    });
  });
});
