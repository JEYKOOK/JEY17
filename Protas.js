const express = require('express')
const bodyParser = require('body-parser')
const { PrismaClient } =  require('@prisma/client')
const app = express()
app.use(bodyParser.json())
const port = 3000
const prisma = new PrismaClient()

app.get("/Protas", async(req, res) => {
    const Protas = await prisma.protas.findMany();
    res.json(Protas);
});

app.post("/AgregarProta", async(req, res) => {
    const NuevoProta = req.body;

    const resultado = await prisma.protas.create({
        data: NuevoProta
    })

    res.json({
        mensaje: "Nuevo Prota Agregado",
        Protas: resultado
    });
});

app.put("/ActualizarProta/:id", async (req, res) => {
    const { id } = req.params;
    const datosNuevos = req.body;

    try {
        const actualizado = await prisma.protas.update({
            where: { 
                id: parseInt(id) 
            },
            data: datosNuevos 
        });

        res.json({
            mensaje: `Prota con ID ${id} Actualizado`,
            prota: actualizado
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error interno al actualizar", detalle: error.message });
    }
});

app.delete("/prota/:id", async (req, res) => {
    const id = req.params.id;

    console.log("ID del Prota a Eliminar:", id);

    const eliminado = await 
    prisma.protas.delete({
        where: {
            id: parseInt(id)
        }
    });

    res.json({
        mensaje: `Prota con ID ${id} Eliminado Correctamente`
    });
});

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})