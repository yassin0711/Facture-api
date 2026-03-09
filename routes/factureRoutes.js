const express = require("express");
const router = express.Router();
const Facture = require("../models/Facture");

/**
 * @swagger
 * components:
 *   schemas:
 *     Facture:
 *       type: object
 *       required:
 *         - client
 *         - ammount
 *         - status
 *         - date
 *       properties:
 *         id:
 *           type: string
 *           description: The auto-generated id of the facture
 *         client:
 *           type: string
 *           description: The client id
 *         ammount:
 *           type: number
 *           description: The amount of the facture
 *         status:
 *           type: string
 *           enum: [Paid, Unpaid]
 *           description: The status of the facture
 *         date:
 *           type: string
 *           format: date
 *           description: The date of the facture
 *       example:
 *         id: 60d5ecb74b24c72b8c8b4567
 *         client: 60d5ecb74b24c72b8c8b4568
 *         ammount: 100.50
 *         status: Unpaid
 *         date: 2021-06-25T00:00:00.000Z
 */

/**
 * @swagger
 * /api/factures:
 *   get:
 *     summary: Get all factures
 *     tags: [Factures]
 *     responses:
 *       200:
 *         description: List of all factures
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Facture'
 *       500:
 *         description: Server error
 */
router.get("/", async (req, res) => {
  try {
    const factures = await Facture.find().populate("client", "name email");
    res.json(factures);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * @swagger
 * /api/factures/{id}:
 *   get:
 *     summary: Get a facture by ID
 *     tags: [Factures]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: The facture id
 *     responses:
 *       200:
 *         description: The facture data
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Facture'
 *       404:
 *         description: Facture not found
 *       500:
 *         description: Server error
 */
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

/**
 * @swagger
 * /api/factures:
 *   post:
 *     summary: Create a new facture
 *     tags: [Factures]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Facture'
 *     responses:
 *       201:
 *         description: The facture was successfully created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Facture'
 *       400:
 *         description: Bad request
 */
router.post("/", async (req, res) => {
  try {
    const facture = await Facture.create(req.body);
    res.status(201).json(facture);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

/**
 * @swagger
 * /api/factures/{id}:
 *   put:
 *     summary: Update a facture
 *     tags: [Factures]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: The facture id
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Facture'
 *     responses:
 *       200:
 *         description: The facture was updated
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Facture'
 *       404:
 *         description: Facture not found
 *       400:
 *         description: Bad request
 */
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

/**
 * @swagger
 * /api/factures/{id}/pay:
 *   put:
 *     summary: Mark a facture as paid
 *     tags: [Factures]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: The facture id
 *     responses:
 *       200:
 *         description: The facture was marked as paid
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Facture'
 *       404:
 *         description: Facture not found
 *       400:
 *         description: Bad request
 */
router.put("/:id/pay", async (req, res) => {
  try {
    const facture = await Facture.findByIdAndUpdate(
      req.params.id,
      { status: "Paid" },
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

/**
 * @swagger
 * /api/factures/{id}:
 *   delete:
 *     summary: Delete a facture
 *     tags: [Factures]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: The facture id
 *     responses:
 *       200:
 *         description: The facture was deleted
 *       404:
 *         description: Facture not found
 *       500:
 *         description: Server error
 */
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
