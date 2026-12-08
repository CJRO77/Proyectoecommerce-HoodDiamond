


require("dotenv").config();
const mongoose = require("mongoose");
const Producto = require("./models/Productos");
const productosJSON = require("./productos.json");

mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("Conectado a MongoDB para actualizar descripciones...");

    for (const producto of productosJSON) {
      await Producto.updateOne(
        { id: producto.id },
        { $set: { description: producto.description } }
      );
    }

    console.log("¡Descripciones actualizadas correctamente!");

    await mongoose.disconnect();
    process.exit(0);
  })
  .catch(async (err) => {
    console.error("Error al actualizar:", err);
    await mongoose.disconnect();
    process.exit(1);
  });
