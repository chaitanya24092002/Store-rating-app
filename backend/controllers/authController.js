const pool = require("../db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
  try {
    const { name, email, password, address } = req.body;

    const userExist = await pool.query(
      "SELECT * FROM users WHERE email=$1",
      [email]
    );
    if (userExist.rows.length)
      return res.status(400).json("Email already registered");

    const hash = await bcrypt.hash(password, 10);

    await pool.query(
      "INSERT INTO users(name,email,password,address,role) VALUES($1,$2,$3,$4,'user')",
      [name, email, hash, address]
    );

    res.json("User Registered Successfully");
  } catch (err) {
    res.status(500).json(err.message);
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const result = await pool.query(
      "SELECT * FROM users WHERE email=$1",
      [email]
    );
    if (!result.rows.length) return res.status(404).json("User not found");

    const valid = await bcrypt.compare(password, result.rows[0].password);
    if (!valid) return res.status(400).json("Invalid password");

    const token = jwt.sign(
      {
        id: result.rows[0].id,
        role: result.rows[0].role,
        email: result.rows[0].email
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({ token, role: result.rows[0].role });
  } catch (err) {
    res.status(500).json(err.message);
  }
};
