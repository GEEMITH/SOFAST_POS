const express = require('express');
const router = express.Router();
const { loginUser, registerUser, getUsers, updateUser } = require('../controllers/authController');

router.post('/login', loginUser);
router.post('/register', registerUser);
router.get('/users', getUsers);
router.put('/users/:id', updateUser);

module.exports = router;
