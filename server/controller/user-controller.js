const userService = require("../service/user-service");
const { validationResult } = require("express-validator");
const ApiError = require("../exceptions/api-error");

class UserController {
  async registration(req, res, next) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        const formatedErrors = errors.array().map((err) => ({
          path: err.path,
          msg: err.msg,
        }));
        return next(
          ApiError.BadRequest(
            "Ошибка валидации (registration user_controller)",
            formatedErrors,
          ),
        );
      }

      const { email, password } = req.body;
      const userData = await userService.registration(email, password);
      return res.json(userData);
    } catch (e) {
      next(e);
    }
  }

  async login(req, res, next) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        const formatedErrors = errors.array().map((err) => ({
          path: err.path,
          msg: err.msg,
        }));
        return next(
          ApiError.BadRequest(
            "Ошибка валидации (login user_controller)",
            formatedErrors,
          ),
        );
      }
      const { email, password } = req.body;
      const userData = await userService.login(email, password);
      res.cookie("refreshToken", userData.refreshToken, {
        maxAge: 30 * 24 * 60 * 60 * 1000,
        httpOnly: true,
      });
      return res.json(userData);
    } catch (e) {
      next(e);
    }
  }

  async logout(req, res, next) {
    try {
      const refreshToken = req.cookies.refreshToken;
      if (!refreshToken) {
        throw new Error("Refresh token is missing");
      }
      const token = await userService.logout(refreshToken);
      res.clearCookie("refreshToken", { httpOnly: true });
      res.json({
        token: token,
        message: "Token has been deleted",
      });
    } catch (e) {
      console.error("Error in logout:", e.message);
      next(e);
    }
  }

  async activate(req, res, next) {
    try {
      const activationLink = req.params.link;
      await userService.activate(activationLink);
      return res.redirect(process.env.CLIENT_URL);
    } catch (e) {
      next(e);
    }
  }

  async refresh(req, res, next) {
    try {
      console.log("Cookies:", req.cookies);
      const { refreshToken } = req.cookies;
      const userData = await userService.refresh(refreshToken);

      res.cookie("refreshToken", userData.refreshToken, {
        maxAge: 30 * 24 * 60 * 60 * 1000,
        httpOnly: true,
        sameSite: "lax",
        secure: false,
      });

      return res.json({
        accessToken: userData.accessToken,
        user: userData.user,
      });
    } catch (e) {
      next(e);
    }
  }

  async setProfileImage(req, res, next) {
    try {
      const userId = req.user.id;

      if (!req.file) {
        return res.status(400).json({ message: "Файл не найден" });
      }

      const imagePath = req.file.filename;
      const updatedUser = await userService.setProfileImage(userId, imagePath);

      return res.json(updatedUser);
    } catch (e) {
      console.error(e);
      next(e);
    }
  }
}

module.exports = new UserController();
