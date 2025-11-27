import express from "express";
import Asset from "../models/Asset.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

// @desc    Get all assets for logged in user
// @route   GET /api/assets
// @access  Private
router.get("/", protect, async (req, res) => {
    try {
        const assets = await Asset.find({ userId: req.user._id });
        res.json(assets);
    } catch (error) {
        res.status(500).json({ message: "Server Error" });
    }
});

// @desc    Add a new asset
// @route   POST /api/assets
// @access  Private
router.post("/", protect, async (req, res) => {
    const { name, symbol, type, quantity, buyPrice } = req.body;

    if (!name || !symbol || !type || !quantity || !buyPrice) {
        return res.status(400).json({ message: "Please add all fields" });
    }

    try {
        const asset = await Asset.create({
            userId: req.user._id,
            name,
            symbol,
            type,
            quantity,
            buyPrice,
        });
        res.status(201).json(asset);
    } catch (error) {
        res.status(500).json({ message: "Server Error" });
    }
});

// @desc    Delete an asset
// @route   DELETE /api/assets/:id
// @access  Private
router.delete("/:id", protect, async (req, res) => {
    try {
        const asset = await Asset.findById(req.params.id);

        if (!asset) {
            return res.status(404).json({ message: "Asset not found" });
        }

        // Check for user
        if (!req.user) {
            return res.status(401).json({ message: "User not found" });
        }

        // Make sure the logged in user matches the asset user
        if (asset.userId.toString() !== req.user.id) {
            return res.status(401).json({ message: "User not authorized" });
        }

        await asset.deleteOne();
        res.json({ id: req.params.id });
    } catch (error) {
        res.status(500).json({ message: "Server Error" });
    }
});

export default router;
