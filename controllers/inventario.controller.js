const { inventario, generarNuevoId } = require("../data/inventario");

const TIPOS_VALIDOS = ["ARMA", "ARMADURA", "CONSUMIBLE"];

const obtenerInventario = (req, res) => {
    const { tipo } = req.query;

    if (tipo) {
        const tipoNormalizado = tipo.toUpperCase();
        if (!TIPOS_VALIDOS.includes(tipoNormalizado)) {
            return res.status(400).json({
                error: `Tipo inválido. Los tipos permitidos son: ${TIPOS_VALIDOS.join(", ")}.`
            });
        }
        const filtrados = inventario.filter(obj => obj.tipo === tipoNormalizado);
        return res.status(200).json(filtrados);
    }

    return res.status(200).json(inventario);
};

const obtenerObjetoPorId = (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id)) {
        return res.status(400).json({ error: "El ID debe ser un número entero válido." });
    }

    const objeto = inventario.find(item => item.id === id);

    if (!objeto) {
        return res.status(404).json({ error: `No se encontró ningún objeto con el ID ${id}.` });
    }

    return res.status(200).json(objeto);
};

const agregarObjeto = (req, res) => {
    const { nombre, tipo, cantidad, valor } = req.body || {};

    if (!nombre || typeof nombre !== "string" || nombre.trim() === "") {
        return res.status(400).json({ error: "El nombre del objeto es obligatorio." });
    }

    if (!tipo || typeof tipo !== "string" || !TIPOS_VALIDOS.includes(tipo.toUpperCase())) {
        return res.status(400).json({
            error: `El tipo debe ser uno de los siguientes: ${TIPOS_VALIDOS.join(", ")}.`
        });
    }

    if (typeof cantidad !== "number" || !Number.isInteger(cantidad) || cantidad <= 0) {
        return res.status(400).json({
            error: "La cantidad debe ser un número entero mayor a cero."
        });
    }

    if (typeof valor !== "number" || isNaN(valor) || valor < 0) {
        return res.status(400).json({
            error: "El valor debe ser un número y no puede ser negativo."
        });
    }

    const nuevoObjeto = {
        id: generarNuevoId(),
        nombre: nombre.trim(),
        tipo: tipo.toUpperCase(),
        cantidad,
        valor
    };

    inventario.push(nuevoObjeto);

    return res.status(201).json({
        mensaje: "Objeto agregado al inventario correctamente.",
        objeto: nuevoObjeto
    });
};

const usarObjeto = (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id)) {
        return res.status(400).json({ error: "El ID debe ser un número entero válido." });
    }

    const indice = inventario.findIndex(item => item.id === id);

    if (indice === -1) {
        return res.status(404).json({ error: `No se encontró ningún objeto con el ID ${id}.` });
    }

    const objeto = inventario[indice];

    if (objeto.cantidad <= 0) {
        return res.status(400).json({
            error: `No se puede utilizar "${objeto.nombre}" porque su cantidad es cero.`
        });
    }

    objeto.cantidad -= 1;

    if (objeto.cantidad === 0) {
        const [eliminado] = inventario.splice(indice, 1);
        return res.status(200).json({
            mensaje: `Se utilizó la última unidad de "${eliminado.nombre}" y fue eliminado del inventario.`,
            objetoEliminado: eliminado
        });
    }

    return res.status(200).json({
        mensaje: `Se utilizó una unidad de "${objeto.nombre}".`,
        objeto
    });
};

const actualizarObjeto = (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id)) {
        return res.status(400).json({ error: "El ID debe ser un número entero válido." });
    }

    const objeto = inventario.find(item => item.id === id);

    if (!objeto) {
        return res.status(404).json({ error: `No se encontró ningún objeto con el ID ${id}.` });
    }

    const { nombre, tipo, cantidad, valor } = req.body || {};

    if (nombre !== undefined && (typeof nombre !== "string" || nombre.trim() === "")) {
        return res.status(400).json({ error: "El nombre no puede estar vacío." });
    }

    if (tipo !== undefined && (typeof tipo !== "string" || !TIPOS_VALIDOS.includes(tipo.toUpperCase()))) {
        return res.status(400).json({
            error: `El tipo debe ser uno de los siguientes: ${TIPOS_VALIDOS.join(", ")}.`
        });
    }

    if (cantidad !== undefined && (typeof cantidad !== "number" || !Number.isInteger(cantidad) || cantidad <= 0)) {
        return res.status(400).json({
            error: "La cantidad debe ser un número entero mayor a cero."
        });
    }

    if (valor !== undefined && (typeof valor !== "number" || isNaN(valor) || valor < 0)) {
        return res.status(400).json({
            error: "El valor debe ser un número y no puede ser negativo."
        });
    }

    if (nombre !== undefined) objeto.nombre = nombre.trim();
    if (tipo !== undefined) objeto.tipo = tipo.toUpperCase();
    if (cantidad !== undefined) objeto.cantidad = cantidad;
    if (valor !== undefined) objeto.valor = valor;

    return res.status(200).json({
        mensaje: "Objeto actualizado correctamente.",
        objeto
    });
};

const eliminarObjeto = (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id)) {
        return res.status(400).json({ error: "El ID debe ser un número entero válido." });
    }

    const indice = inventario.findIndex(item => item.id === id);

    if (indice === -1) {
        return res.status(404).json({ error: `No se encontró ningún objeto con el ID ${id}.` });
    }

    const [eliminado] = inventario.splice(indice, 1);

    return res.status(200).json({
        mensaje: "Objeto eliminado del inventario.",
        objetoEliminado: eliminado
    });
};

module.exports = {
    obtenerInventario,
    obtenerObjetoPorId,
    agregarObjeto,
    usarObjeto,
    actualizarObjeto,
    eliminarObjeto
};
