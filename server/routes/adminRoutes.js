const express = require('express');
const router = express.Router();

const adminController = require('../controllers/adminController');
const  {authenticateToken}  = require('../middleware/authenticateToken');
const  {authorizeAdmin}  = require('../middleware/authorizeAdmin');

//Staff operations by admin

router.post('/create-staff', authenticateToken, authorizeAdmin, adminController.createStaff);
router.get('/get-staff', authenticateToken, authorizeAdmin, adminController.getStaff);
// router.put('/update-staff/:id', authenticateToken, authorizeAdmin, adminController.updateStaff);
// router.delete('/delete-staff/:id', authenticateToken, authorizeAdmin, adminController.deleteStaff);

//class operations by admin

// router.post('/create-class', authenticateToken, authorizeAdmin, adminController.createClass);
// router.get('/get-classes', authenticateToken, authorizeAdmin, adminController.getClasses);
// router.put('/update-class/:id', authenticateToken, authorizeAdmin, adminController.updateClass);
// router.delete('/delete-class/:id', authenticateToken, authorizeAdmin, adminController.deleteClass);

// //Subject operations by admin
// router.post('/create-subject', authenticateToken, authorizeAdmin, adminController.createSubject);
// router.get('/get-subjects', authenticateToken, authorizeAdmin, adminController.getSubjects);
// router.put('/update-subject/:id', authenticateToken, authorizeAdmin, adminController.updateSubject);
// router.delete('/delete-subject/:id', authenticateToken, authorizeAdmin, adminController.deleteSubject);

module.exports = router;