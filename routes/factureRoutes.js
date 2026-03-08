const express = require("express");
const router = express.Router();
const Facture = require("../models/Facture");

// Get all factures
router.get("/", async (req, res) => {
  try {
    const factures = await Facture.find().populate("client", "name email");
    res.json(factures);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get facture by ID
router.get("/:id", async (req, res) => {
  try {
    const facture = await Facture.findById(req.params.id).populate("client");
    if (!facture) {
      return res.status(404).json({ error: "Facture not found" });
    }
    res.json(facture);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create new facture
router.post("/", async (req, res) => {
  try {
    const facture = await Facture.create(req.body);
    res.status(201).json(facture);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Update facture
router.put("/:id", async (req, res) => {
  try {
    const facture = await Facture.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate("client");
    if (!facture) {
      return res.status(404).json({ error: "Facture not found" });
    }
    res.json(facture);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Delete facture
router.delete("/:id", async (req, res) => {
  try {
    const facture = await Facture.findByIdAndDelete(req.params.id);
    if (!facture) {
      return res.status(404).json({ error: "Facture not found" });
    }
    res.json({ message: "Facture deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
