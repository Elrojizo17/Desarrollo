// backend/index.js

const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 4000;

// ======== MIDDLEWARES ========
app.use(cors());           // Permite peticiones desde el frontend
app.use(express.json());   // Permite recibir y enviar JSON

// ======== DATOS SIMULADOS ========
// (Estos datos se perderán al reiniciar el servidor, ya que no hay base de datos)
let vehiculos = [
    { id: 1, placa: "ABC123", tipo: "carro", horaEntrada: "08:00", horaSalida: null },
];

// ======== RUTAS API ========

// ✅ GET - Listar todos los vehículos
app.get("/vehiculos", (req, res) => {
    res.json(vehiculos);
});

// ✅ POST - Registrar nuevo vehículo
app.post("/vehiculos", (req, res) => {
    const nuevoVehiculo = {
        id: Date.now(),  // ID generado automáticamente
        ...req.body,     // placa, tipo, horaEntrada, etc.
    };
    vehiculos.push(nuevoVehiculo);
    res.status(201).json(nuevoVehiculo);
});

// ✅ PUT - Actualizar datos de un vehículo
app.put("/vehiculos/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const index = vehiculos.findIndex(v => v.id === id);

    if (index !== -1) {
        vehiculos[index] = { ...vehiculos[index], ...req.body };
        res.json(vehiculos[index]);
    } else {
        res.status(404).json({ message: "Vehículo no encontrado" });
    }
});

// ✅ DELETE - Eliminar vehículo por ID
app.delete("/vehiculos/:id", (req, res) => {
    const id = parseInt(req.params.id);
    vehiculos = vehiculos.filter(v => v.id !== id);
    res.json({ message: "Vehículo eliminado" });
});

// ======== INICIAR SERVIDOR ========
app.listen(PORT, () => {
    console.log(`Servidor backend corriendo en http://localhost:${PORT}`);
});
