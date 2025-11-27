import express from "express";
import {
    getFinancialRecords,
    addFinancialRecord,
    deleteFinancialRecord,
} from "../controllers/financialController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.route("/").get(protect, getFinancialRecords).post(protect, addFinancialRecord);
router.route("/:id").delete(protect, deleteFinancialRecord);

export default router;
