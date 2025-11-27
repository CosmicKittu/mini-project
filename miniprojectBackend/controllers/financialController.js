import FinancialRecord from "../models/FinancialRecord.js";

// @desc    Get all financial records
// @route   GET /api/financial
// @access  Private
export const getFinancialRecords = async (req, res) => {
    try {
        const records = await FinancialRecord.find({ userId: req.user._id });
        res.json(records);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Add a new financial record
// @route   POST /api/financial
// @access  Private
export const addFinancialRecord = async (req, res) => {
    const { date, description, amount, category, paymentMethod } = req.body;

    if (!date || !description || !amount || !category || !paymentMethod) {
        return res.status(400).json({ message: "Please fill in all fields" });
    }

    try {
        const record = new FinancialRecord({
            userId: req.user._id,
            date,
            description,
            amount,
            category,
            paymentMethod,
        });

        const createdRecord = await record.save();
        res.status(201).json(createdRecord);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete a financial record
// @route   DELETE /api/financial/:id
// @access  Private
export const deleteFinancialRecord = async (req, res) => {
    try {
        const record = await FinancialRecord.findById(req.params.id);

        if (!record) {
            return res.status(404).json({ message: "Record not found" });
        }

        // Make sure user owns the record
        if (record.userId.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: "Not authorized" });
        }

        await record.deleteOne();
        res.json({ message: "Record removed" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
