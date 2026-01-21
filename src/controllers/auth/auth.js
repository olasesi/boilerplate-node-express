

const register = async (req, res) => {
  try {
   return res.json({ status: 200, success:true, message: 'Registration successful' });
  } catch (error) {
    return res.json({
      status: 500,
      success: false,
      message: 'Internal server error during registration',
    });
  }
};

const login = async (req, res) => {
  try {
    return res.json({ status: 200, success: true, message: 'Login was successful' });
  } catch (error) {
    return res.json({
      status: 500,
      success: false,
      message: 'Internal server error during login',
    });
  }
};

module.exports = {
  register,
  login,
};