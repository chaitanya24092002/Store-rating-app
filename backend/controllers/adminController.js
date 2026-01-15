const pool = require("../db");
const bcrypt = require("bcrypt");


exports.dashboard = async (req, res) => {
  try {
    const users = await pool.query("SELECT COUNT(*) FROM users");
    const stores = await pool.query("SELECT COUNT(*) FROM stores");
    const ratings = await pool.query("SELECT COUNT(*) FROM ratings");

    res.json({
      totalUsers: users.rows[0].count,
      totalStores: stores.rows[0].count,
      totalRatings: ratings.rows[0].count
    });
  } catch (err) {
    res.status(500).json(err.message);
  }
};

exports.addUser = async (req, res) => {
  try {
    const { name, email, password, address, role } = req.body;

    const hash = await bcrypt.hash(password, 10);

    await pool.query(
      "INSERT INTO users(name,email,password,address,role) VALUES($1,$2,$3,$4,$5)",
      [name, email, hash, address, role]
    );

    res.json("User Added Successfully");
  } catch (err) {
    res.status(500).json(err.message);
  }
};


exports.addStore = async (req, res) => {
  try {
    const { name, email, address, owner_id } = req.body;

    await pool.query(
      "INSERT INTO stores(name,email,address,owner_id) VALUES($1,$2,$3,$4)",
      [name, email, address, owner_id]
    );

    res.json("Store Added Successfully");
  } catch (err) {
    res.status(500).json(err.message);
  }
};

exports.getUsers = async (req, res) => {
  const users = await pool.query(
    "SELECT id,name,email,address,role FROM users"
  );
  res.json(users.rows);
};

exports.getStores = async (req, res) => {
  const stores = await pool.query(`
    SELECT s.id,s.name,s.email,s.address,COALESCE(AVG(r.rating),0) as rating
    FROM stores s
    LEFT JOIN ratings r ON s.id=r.store_id
    GROUP BY s.id
  `);
  res.json(stores.rows);
};
