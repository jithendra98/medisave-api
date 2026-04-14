/**
 * ============================================
 * Medicine Routes
 * ============================================
 * GET /api/medicines               → List all (search + filter)
 * GET /api/medicines/categories    → Get distinct categories
 * GET /api/medicines/:id           → Single medicine
 * GET /api/medicines/:id/substitutes → Cheaper substitutes
 */

const express = require('express');
const router = express.Router();
const {
  getAllMedicines,
  getMedicineById,
  getSubstitutes,
  getCategories,
} = require('../controllers/medicineController');
const { medicineIdRule } = require('../middleware/validate');

// List all medicines (public)
// Query: ?search=paracetamol&category=Pain Relief
router.get('/', getAllMedicines);

// Get distinct categories (public) — must be BEFORE /:id
router.get('/categories', getCategories);

// Get single medicine by ID (public)
router.get('/:id', medicineIdRule, getMedicineById);

// Get substitutes for a medicine (public)
router.get('/:id/substitutes', medicineIdRule, getSubstitutes);

module.exports = router;
