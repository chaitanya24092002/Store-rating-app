const pool = require("../db");


exports.getStores = async (req, res) => {
  const stores = await pool.query(`
    SELECT s.id,s.name,s.address,
    COALESCE(AVG(r.rating),0) as rating
    FROM stores s
    LEFT JOIN ratings r ON s.id=r.store_id
    GROUP BY s.id
  `);

  res.json(stores.rows);
};

exports.submitRating = async (req, res) => {
  const { store_id, rating } = req.body;

  await pool.query(
    `
    INSERT INTO ratings(user_id,store_id,rating)
    VALUES($1,$2,$3)
    ON CONFLICT (user_id,store_id)
    DO UPDATE SET rating=$3
    `,
    [req.user.id, store_id, rating]
  );

  res.json("Rating Submitted");
};
