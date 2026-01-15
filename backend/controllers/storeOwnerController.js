const pool = require("../db");

exports.dashboard = async (req, res) => {
  const users = await pool.query(`
    SELECT u.name, r.rating
    FROM ratings r
    JOIN users u ON r.user_id=u.id
    JOIN stores s ON r.store_id=s.id
    WHERE s.owner_id=$1
  `, [req.user.id]);

  const avg = await pool.query(`
    SELECT AVG(r.rating)
    FROM ratings r
    JOIN stores s ON r.store_id=s.id
    WHERE s.owner_id=$1
  `, [req.user.id]);

  res.json({
    users: users.rows,
    averageRating: avg.rows[0].avg
  });
};
