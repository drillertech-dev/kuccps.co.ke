const db = require('../db');

exports.submitContact = (req,res)=>{
  const { name, email, message } = req.body;
  if(!name || !email || !message) return res.status(400).json({error:'name, email and message required'});
  db.run('INSERT INTO contacts (name,email,message) VALUES (?,?,?)', [name,email,message], function(err){
    if(err) return res.status(500).json({error:'DB error'});
    res.json({id: this.lastID, status:'ok'});
  });
};
