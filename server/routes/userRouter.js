const router = require("express").Router();
const UserController = require("../controller/user-controller");
const UserModel = require("../models/user/user-model");
const isAuthMiddleware = require("../middlewares/isAuth-middleware");
const multer = require("multer");
const path = require("node:path");
const { body } = require("express-validator");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.resolve(__dirname, "..", "static", "uploads"));
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, file.fieldname + "." + Date.now() + ext);
  },
});

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 18000000, // 18MB
    files: 5, // Maximum number of files
    fieldSize: 1000000, // 1MB for form fields
  },
});

router.post(
  "/registration",
  body("email")
    .notEmpty()
    .withMessage("Поле не может быть пустым")
    .bail()
    .isEmail()
    .withMessage("Некорректный формат эл. почты")
    .custom(async (email) => {
      const candidate = await UserModel.findOne({ where: { email } });
      if (candidate) {
        throw new Error("Пользователь с такой почтой уже существует");
      }
    }),
  body("password")
    .notEmpty()
    .withMessage("Поле не может быть пустым")
    .bail()
    .isLength({ min: 5, max: 32 })
    .withMessage("Пароль должен быть от 5 до 32 символов"),
  UserController.registration,
);
router.post(
  "/login",
  body("email")
    .notEmpty()
    .withMessage("Почта не может быть пустой")
    .bail()
    .isEmail()
    .withMessage("Неверная почта или пароль")
    .custom(async (email) => {
      const user = await UserModel.findOne({ where: { email } });
      if (!user) {
        throw new Error("Пользователь с таким email не найден");
      }
    }),
  body("password").notEmpty().withMessage("Пароль не может быть пустым"),
  UserController.login,
);

router.post("/logout", UserController.logout);
router.get("/activate/:link", UserController.activate);
router.get("/refresh", UserController.refresh);

router.post(
  "/profile/image",
  isAuthMiddleware,
  upload.single("image"),
  UserController.setProfileImage,
);

module.exports = router;
