const express = require("express");
const router = express.Router();
const {
    obtenerInventario,
    obtenerObjetoPorId,
    agregarObjeto,
    usarObjeto,
    actualizarObjeto,
    eliminarObjeto
} = require("../controllers/inventario.controller");

router.get("/", obtenerInventario);
router.get("/:id", obtenerObjetoPorId);
router.post("/", agregarObjeto);
router.patch("/:id/usar", usarObjeto);
router.put("/:id", actualizarObjeto);
router.delete("/:id", eliminarObjeto);

module.exports = router;
