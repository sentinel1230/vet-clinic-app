const adminService = require("../service/admin-service");

class AdminController {
  async getAllUsers(req, res, next) {
    try {
      const users = await adminService.getAllUsers();
      return res.json(users);
    } catch (e) {
      next(e);
    }
  }

  async deleteUser(req, res, next) {
    try {
      const { id } = req.params;
      const result = await adminService.deleteUser(id);
      return res.json(result);
    } catch (e) {
      next(e);
    }
  }

  async updateUserRole(req, res, next) {
    try {
      const { id } = req.params;
      const { role } = req.body;
      const result = await adminService.updateUserRole(id, role);
      return res.json(result);
    } catch (e) {
      next(e);
    }
  }

  async assignUserToClinic(req, res, next) {
    try {
      const { userId, clinicId } = req.body;
      const result = await adminService.assignUserToClinic(userId, clinicId);
      return res.json(result);
    } catch (e) {
      next(e);
    }
  }
}

module.exports = new AdminController();
