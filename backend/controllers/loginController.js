const db = require('../config/db')

const login = async (req, res) => {
  try {
    const sql = "SELECT * FROM login WHERE email = ? AND password = ?";
    const values = [
      req.body.email,
      req.body.password,
    ];

    db.query(sql, values, (err, data) => {
      if (err) {
        return res.json({
          success: false,
          message: "Login fail",
          err,
        });
      }

      return res.json({
        success: true,
        message: "Login successfully",
        data,
      });
    });

  } catch (error) {
    console.log(error);
  }
};

module.exports = { login };