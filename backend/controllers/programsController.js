const db = require('../db');

exports.listPrograms = (req,res)=>{
  const q = req.query.q || '';
  const sql = q ? `SELECT * FROM programs WHERE name LIKE ? OR code LIKE ? ORDER BY name` : `SELECT * FROM programs ORDER BY name`;
  const params = q ? [`%${q}%`,`%${q}%`] : [];
  db.all(sql, params, (err,rows)=>{
    if(err) return res.status(500).json({error:'DB error'});
    res.json({programs: rows});
  });
};
