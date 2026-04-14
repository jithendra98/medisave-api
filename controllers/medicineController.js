/**
 * ============================================
 * Medicine Controller
 * ============================================
 * Handles listing, searching, filtering, and
 * substitute lookups for medicines.
 */

const { validationResult } = require('express-validator');
const Medicine = require('../models/Medicine');

/**
 * GET /api/medicines
 * List all medicines with optional search and category filter.
 * Query params: ?search=paracetamol&category=Pain Relief
 */
const getAllMedicines = async (req, res) => {
  try {
    const { search, category } = req.query;

    const medicines = await Medicine.findAll({ search, category });

    return res.status(200).json({
      success: true,
      count: medicines.length,
      data: medicines,
    });
  } catch (error) {
    console.error('Get medicines error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error.',
    });
  }
};

/**
 * GET /api/medicines/:id
 * Get a single medicine by its ID.
 */
const getMedicineById = async (req, res) => {
  try {
    // Validate params
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array(),
      });
    }

    const medicine = await Medicine.findById(req.params.id);

    if (!medicine) {
      return res.status(404).json({
        success: false,
        message: 'Medicine not found.',
      });
    }

    return res.status(200).json({
      success: true,
      data: medicine,
    });
  } catch (error) {
    console.error('Get medicine error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error.',
    });
  }
};

/**
 * GET /api/medicines/:id/substitutes
 * Get all cheaper generic substitutes for a branded medicine.
 * Response includes the original medicine + list of substitutes
 * with their savings percentage.
 */
const getSubstitutes = async (req, res) => {
  try {
    // Validate params
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array(),
      });
    }

    const medicineId = req.params.id;

    // Fetch the original medicine
    const medicine = await Medicine.findById(medicineId);
    if (!medicine) {
      return res.status(404).json({
        success: false,
        message: 'Medicine not found.',
      });
    }

    // Fetch its substitutes
    const substitutes = await Medicine.findSubstitutes(medicineId);

    return res.status(200).json({
      success: true,
      data: {
        original: medicine,
        substitutes,
        substituteCount: substitutes.length,
      },
    });
  } catch (error) {
    console.error('Get substitutes error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error.',
    });
  }
};

/**
 * GET /api/medicines/categories
 * Get all distinct medicine categories.
 */
const getCategories = async (req, res) => {
  try {
    const categories = await Medicine.getCategories();

    return res.status(200).json({
      success: true,
      data: categories,
    });
  } catch (error) {
    console.error('Get categories error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error.',
    });
  }
};

module.exports = {
  getAllMedicines,
  getMedicineById,
  getSubstitutes,
  getCategories,
};
