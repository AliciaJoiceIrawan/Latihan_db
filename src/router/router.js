const express = require('express');
const router = express.Router();
const basoController = require('../Controller/basoController');
const auth = require('../middleware/auth');


router.get('/', auth, basoController.tampilData);

router.post('/tambah', auth, basoController.createData);

router.put('/:id', auth, basoController.updateData);

router.delete('/:id', auth, basoController.deleteData);

router.get('/:id', basoController.getById);


module.exports = router;
