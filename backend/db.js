const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');
const dbFile = process.env.DATABASE_FILE || path.join(__dirname, 'data', 'portal.db');

// ensure data folder exists
const dataDir = path.dirname(dbFile);
if(!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

const db = new sqlite3.Database(dbFile, (err)=>{
  if(err) console.error('Failed to open DB', err);
  else console.log('Connected to SQLite DB:', dbFile);
});

module.exports = db;
