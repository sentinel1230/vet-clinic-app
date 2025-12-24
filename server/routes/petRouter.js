const router = require("express").Router();
const petController = require("../controller/pet-controller");
const isAuthMiddleware = require("../middlewares/isAuth-middleware");

router.get("/", isAuthMiddleware, petController.getAllPetsByUserId);
router.post("/", isAuthMiddleware, petController.createPet);
router.put("/:id", isAuthMiddleware, petController.updatePet);
router.delete("/:id", isAuthMiddleware, petController.delete);

module.exports = router;
