const { body } = require("express-validator");
const UserModel = require("../models/user-model");

const registrationValidator = [
  body("email")
    .isEmail()
    .withMessage("Некорректный формат эл. почты")
    .custom(async (email) => {
      const candidate = await UserModel.findOne({ where: { email } });
      if (candidate) {
        throw new Error("Пользователь с такой почтой уже существует");
      }
    }),
  body("password")
    .isLength({ min: 5, max: 32 })
    .withMessage("Пароль должен быть от 5 до 32 символов"),
];
