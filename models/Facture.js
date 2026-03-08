const mongoose = require("mongoose");

const FactureSchema = new mongoose.Schema(
  {
    client: {
      type: mongoose.Schema.Types.ObjectId,
      required: true
    },
    ammount: {
      type: Number,
      required: true
    },
    status: {
      type: String,
      required: true,
        enum: ["Paid", "Unpaid"],
        default: "Unpaid"
    },
    date: {
      type: Date,
      required: true,
      default: Date.now
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Facture", FactureSchema);