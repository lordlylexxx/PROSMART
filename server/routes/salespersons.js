const express = require('express');
const router = express.Router();
const { listSalespersons, createSalesperson, deleteSalesperson } = require('../controllers/salespersonController');
const multer = require('multer');
const upload = multer();
const { protect, adminOnly } = require('../middleware/auth');

router.get('/', protect, adminOnly, listSalespersons);
router.post('/', protect, adminOnly, createSalesperson);
router.post('/import', protect, adminOnly, upload.single('file'), require('../controllers/salespersonController').importSalespersons);
router.put('/:id', protect, adminOnly, require('../controllers/salespersonController').updateSalesperson);
router.delete('/:id', protect, adminOnly, deleteSalesperson);

module.exports = router;
