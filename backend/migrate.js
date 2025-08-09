// create tables
const db = require('./db');

const sqls = [
`CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  index_no TEXT UNIQUE,
  kcse_year INTEGER,
  password_hash TEXT,
  name TEXT,
  email TEXT,
  created_at TEXT DEFAULT (datetime('now'))
);`,

`CREATE TABLE IF NOT EXISTS programs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT,
  code TEXT UNIQUE,
  min_requirements TEXT,
  created_at TEXT DEFAULT (datetime('now'))
);`,

`CREATE TABLE IF NOT EXISTS placements (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  index_no TEXT,
  program_id INTEGER,
  status TEXT,
  note TEXT,
  created_at TEXT DEFAULT (datetime('now'))
);`,

`CREATE TABLE IF NOT EXISTS contacts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT,
  email TEXT,
  message TEXT,
  created_at TEXT DEFAULT (datetime('now'))
);`
];

let i = 0;
function runNext(){
  if(i>=sqls.length){
    console.log('Migrations complete');
    db.close();
    return;
  }
  db.run(sqls[i], [], (err)=>{
    if(err) console.error('Migration error', err);
    else console.log('Ran migration', i);
    i++; runNext();
  });
}

runNext();
