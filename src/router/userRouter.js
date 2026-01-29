const express = require('express');
const router = express.Router();
const usersController = require('../Controller/usersController');
const auth = require('../middleware/auth');

router.get('/users', auth, usersController.tampilUsers);

router.post('/users', auth, usersController.createUsers);

router.put('/users/:id', auth, usersController.updateUsers);

router.delete('/users/:id', auth, usersController.deleteUsers);

router.get('/users/:id', auth, usersController.getById);

module.exports = router;