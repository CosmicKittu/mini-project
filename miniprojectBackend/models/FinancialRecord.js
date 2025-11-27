import mongoose from "mongoose";

const financialRecordSchema = mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: "User",
        },
        date: {
            type: Date,
            required: true,
        },
        description: {
            type: String,
            required: true,
        },
        amount: {
            type: Number,
            required: true,
        },
        category: {
            type: String,
            required: true,
        },
        paymentMethod: {
            type: String,
            required: true,
        },
    },
    {
        timestamps: true,
    }
);

const FinancialRecord = mongoose.model(
    "FinancialRecord",
    financialRecordSchema
);

export default FinancialRecord;
