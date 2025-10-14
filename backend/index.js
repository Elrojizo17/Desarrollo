// backend/index.js
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 4000;

// ======== MIDDLEWARES ========
app.use(cors());
app.use(express.json());

// ======== DATOS SIMULADOS ========
let vehiculos = [
    { id: 1, placa: "ABC123", tipo: "carro", horaIngreso: "2025-10-08T08:00:00Z", horaSalida: null },
];

// ======== RUTAS API ========

// ✅ GET - Listar todos los vehículos
app.get("/vehiculos", (req, res) => {
    res.json(vehiculos);
});

// ✅ POST - Registrar nuevo vehículo (hora automática)
app.post("/vehiculos", (req, res) => {
    const nuevoVehiculo = {
        id: Date.now(),
        placa: req.body.placa,
        tipo: req.body.tipo,
        horaIngreso: new Date().toISOString(),
        horaSalida: null,
    };

    vehiculos.push(nuevoVehiculo);
    res.status(201).json(nuevoVehiculo);
});

// ✅ PUT - Registrar salida del vehículo
app.put("/vehiculos/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const index = vehiculos.findIndex(v => v.id === id);

    if (index !== -1) {
        vehiculos[index] = {
        ...vehiculos[index],
        horaSalida: new Date().toISOString(),
        };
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
