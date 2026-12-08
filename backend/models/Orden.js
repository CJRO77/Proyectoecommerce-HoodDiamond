// models/Orden.js

const mongoose = require("mongoose");

const ordenSchema = new mongoose.Schema(
  {
    buyer: {
      nombre: { type: String, required: true, trim: true },
      email: {
        type: String,
        required: true,
        trim: true,
        match: [
          /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
          "El correo electrónico no tiene un formato válido.",
        ],
      },
      telefono: { type: String, required: true, trim: true },
    },
    items: {
      type: Array,
      required: true,
      validate: {
        validator: function (items) {
          return items.length > 0;
        },
        message: "La orden debe contener al menos un producto.",
      },
    },
    total: { type: Number, required: true, min: 0 },
    paymentMethod: {
      type: String,
      required: true,
      enum: [
        "Transferencia bancaria",
        "Mercado Pago",
        "Tarjeta de crédito",
        "Efectivo",
      ],
    },
    status: { type: String, default: "pendiente" },
    date: { type: Date, default: Date.now },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Orden", ordenSchema);
