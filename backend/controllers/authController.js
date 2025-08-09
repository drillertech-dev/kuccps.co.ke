const db = require('../db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'changeme';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '2h';

exports.login = (req,res)=>{
  const { index_no, password } = req.body;
  if(!index_no || !password) return res.status(400).json({error:'index_no and password required'});
  db.get('SELECT * FROM users WHERE index_no = ?', [index_no], async (err,row)=>{
    if(err) return res.status(500).json({error:'DB error'});
    if(!row) return res.status(401).json({error:'Invalid credentials'});
    const match = await bcrypt.compare(password, row.password_hash);
    if(!match) return res.status(401).json({error:'Invalid credentials'});
    const token = jwt.sign({id: row.id, index_no: row.index_no}, JWT_SECRET, {expiresIn: JWT_EXPIRES_IN});
    res.json({token, user: {index_no: row.index_no, name: row.name, email: row.email}});
  });
};

exports.register = async (req,res)=>{
  const { index_no, kcse_year, password, name, email } = req.body;
  if(!index_no || !kcse_year || !password) return res.status(400).json({error:'index_no, kcse_year and password required'});
  const hash = await bcrypt.hash(password, 10);
  db.run('INSERT INTO users (index_no,kcse_year,password_hash,name,email) VALUES (?,?,?,?,?)', [index_no,kcse_year,hash,name||'',email||''], function(err){
    if(err) return res.status(500).json({error:'Failed to create user', detail: err.message});
    res.json({id: this.lastID, index_no});
  });
};

exports.me = (req,res)=>{
  const userId = req.user.id;
  db.get('SELECT id,index_no,name,email,kcse_year FROM users WHERE id = ?', [userId], (err,row)=>{
    if(err) return res.status(500).json({error:'DB error'});
    res.json({user: row});
  });
};
