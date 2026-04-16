/**
 * ============================================
 * Prescription Controller
 * ============================================
 * Handles uploading and retrieving user prescriptions.
 * Uses multer middleware for file upload.
 */

const Prescription = require('../models/Prescription');

/**
 * POST /api/prescriptions
 * Upload a prescription image.
 * Expects multipart/form-data with field name "prescription".
 */
const uploadPrescription = async (req, res) => {
  try {
    // 1. Check if a file was uploaded
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No prescription image uploaded. Please attach an image file.',
      });
    }

    const userId = req.user.id;
    // Store relative path so it's portable
    const imageUrl = `uploads/prescriptions/${req.file.filename}`;

    // 2. Save the record in the database
    const result = await Prescription.create(userId, imageUrl);

    return res.status(201).json({
      success: true,
      message: 'Prescription uploaded successfully.',
      data: {
        prescriptionId: result.insertId,
        imageUrl,
        status: 'pending',
      },
    });
  } catch (error) {
    console.error('Upload prescription error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error.',
    });
  }
};

/**
 * GET /api/prescriptions
 * Get all prescriptions uploaded by the logged-in user.
 */
const getUserPrescriptions = async (req, res) => {
  try {
    const userId = req.user.id;
    const prescriptions = await Prescription.findByUser(userId);

    return res.status(200).json({
      success: true,
      count: prescriptions.length,
      data: prescriptions,
    });
  } catch (error) {
    console.error('Get prescriptions error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error.',
    });
  }
};

module.exports = {
  uploadPrescription,
  getUserPrescriptions,
};
