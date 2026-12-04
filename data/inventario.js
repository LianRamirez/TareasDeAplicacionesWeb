let inventario = [
    {
        id: 1,
        nombre: "Poción de vida",
        tipo: "CONSUMIBLE",
        cantidad: 5,
        valor: 50
    },
    {
        id: 2,
        nombre: "Espada de hierro",
        tipo: "ARMA",
        cantidad: 1,
        valor: 250
    },
    {
        id: 3,
        nombre: "Escudo de madera",
        tipo: "ARMADURA",
        cantidad: 1,
        valor: 100
    }
];

let ultimoId = inventario.length > 0 ? Math.max(...inventario.map(item => item.id)) : 0;

const generarNuevoId = () => {
    ultimoId += 1;
    return ultimoId;
};

module.exports = {
    inventario,
    generarNuevoId
};
