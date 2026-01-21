const { Router } = require('express');
const {
  register,
  login,
} = require('../controllers/auth/auth');

const router = Router();

router.get('/register', register);
router.get('/login', login);


const authRouter = router;
module.exports = { authRouter };