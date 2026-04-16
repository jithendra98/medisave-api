/**
 * ============================================
 * Prescription Routes (Protected — JWT required)
 * ============================================
 * POST /api/prescriptions  → Upload a prescription image
 * GET  /api/prescriptions  → Get user's prescriptions
 */

const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const upload = require('../middleware/upload');
const {
  uploadPrescription,
  getUserPrescriptions,
} = require('../controllers/prescriptionController');

// All prescription routes require authentication
router.use(authMiddleware);

// Upload a prescription image (field name: "prescription")
router.post('/', upload.single('prescription'), uploadPrescription);

// Get user's uploaded prescriptions
router.get('/', getUserPrescriptions);

module.exports = router;
