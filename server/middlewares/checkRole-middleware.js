const ApiError = require("../exceptions/api-error");
const jwt = require("jsonwebtoken");
const UserModel = require("../models/user/user-model");

function checkRoleMiddleware(requiredRole) {
  return async function (req, res, next) {
    try {
      const authHeader = req.headers.authorization;
      const token = authHeader.split(" ")[1];

      const decodedToken = jwt.verify(token, process.env.JWT_ACCESS_SECRET);
      const user = await UserModel.findOne({ where: { id: decodedToken.id } });

      if (user.role !== requiredRole) {
        return next(ApiError.UnAuthorizedError());
      }

      req.user = decodedToken;
      next();
    } catch (error) {
      return error(ApiError.UnAuthorizedError());
    }
  };
}

module.exports = checkRoleMiddleware;
