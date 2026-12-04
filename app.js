const express = require("express");
const inventarioRoutes = require("./routes/inventario.routes");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use("/api/inventario", inventarioRoutes);

app.use((req, res) => {
    res.status(404).json({ error: "Ruta no encontrada." });
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
