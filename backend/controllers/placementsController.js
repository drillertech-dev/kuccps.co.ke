const db = require('../db');

exports.getPlacement = (req,res)=>{
  const index = req.params.index;
  const sql = `SELECT p.id as placement_id, p.index_no, p.status, p.note, pr.name as program_name, pr.code as program_code
               FROM placements p
               LEFT JOIN programs pr ON p.program_id = pr.id
               WHERE p.index_no = ?`;
  db.all(sql, [index], (err,rows)=>{
    if(err) return res.status(500).json({error:'DB error'});
    res.json({placements: rows});
  });
};
